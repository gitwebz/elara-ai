'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { Download, Home, Image as ImageIcon, Loader2, Paintbrush, Sparkles, Upload, FileText } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

// import { getProjectAsZip } from '@/actions/download-source';
import { generateInteriorDesign } from '@/ai/flows/generate-interior-design';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { Textarea } from './ui/textarea';
import { Separator } from './ui/separator';

const formSchema = z.object({
  roomType: z.string().min(1, 'Please select a room type.'),
  designStyle: z.string().min(1, 'Please select a style.'),
  userPrompt: z.string().optional(),
  image: z
    .custom<FileList>()
    .refine((files) => files && files.length === 1, 'An image is required.')
    .refine((files) => files && files[0]?.type.startsWith('image/'), 'Only image files are accepted.')
    .refine((files) => files && files[0]?.size <= 1024 * 1024 * 4, 'Image size must be less than 4MB.'),
});

const roomTypes = ["Living Room", "Bedroom", "Wedding Room", "Kitchen", "Office", "Bathroom"];
const designStyles = ["Modern", "Industrial", "Bohemian", "Traditional", "Rustic", "Minimalist"];


export default function InteriorDesignClient() {
  const { toast } = useToast();
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      roomType: '',
      designStyle: '',
      userPrompt: '',
    },
  });
  
  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      form.setValue('image', event.target.files as FileList);
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const readFileAsDataURL = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsLoading(true);
    setGeneratedImage(null);
    try {
      const photoDataUri = await readFileAsDataURL(values.image[0]);
      const result = await generateInteriorDesign({
        photoDataUri,
        roomType: values.roomType,
        designStyle: values.designStyle,
        userPrompt: values.userPrompt,
      });
      setGeneratedImage(result.generatedPhotoDataUri);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Design Generation Failed',
        description: 'There was an error generating your new design. Please try again.',
      });
      console.error('Error generating design:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownloadCode = async () => {
    setIsDownloading(true);
    toast({
      title: 'Preparing Download',
      description: 'Zipping up the source code... please wait.',
    });
    try {
      const zipBase64 = await getProjectAsZip();
      const link = document.createElement('a');
      link.href = `data:application/zip;base64,${zipBase64}`;
      link.download = 'elara-interior-ai-source.zip';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      toast({
        title: 'Download Started',
        description: 'Your source code zip file is downloading.',
      });
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Download Failed',
        description: 'Could not create the zip file. Please try again.',
      });
      console.error('Error downloading source code:', error);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-4 xl:col-span-3">
        <Card className="h-full shadow-sm">
          <CardHeader>
            <CardTitle>Controls</CardTitle>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="image"
                  render={() => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2 font-semibold">
                        <Upload className="h-5 w-5" />
                        Upload Image
                      </FormLabel>
                      <FormControl>
                        <div className="relative mt-2 flex justify-center rounded-lg border-2 border-dashed border-border px-6 py-10 hover:border-primary/50 transition-colors">
                          <div className="text-center">
                            {uploadedImage ? (
                               <div className="relative w-full h-24">
                                <Image
                                  src={uploadedImage}
                                  alt="Uploaded image"
                                  fill
                                  className="mx-auto rounded-md object-cover"
                                />
                              </div>
                            ) : (
                              <ImageIcon className="mx-auto h-12 w-12 text-muted-foreground" />
                            )}
                            <div className="mt-4 flex text-sm leading-6 text-muted-foreground">
                              <label
                                htmlFor="file-upload"
                                className="relative cursor-pointer rounded-md font-semibold text-primary focus-within:outline-none focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 hover:text-primary/80"
                              >
                                <span>Upload a file</span>
                                <Input id="file-upload" name="image" type="file" className="sr-only" onChange={handleImageUpload} accept="image/*" />
                              </label>
                              <p className="pl-1">or drag and drop</p>
                            </div>
                            <p className="text-xs leading-5 text-muted-foreground">PNG, JPG up to 4MB</p>
                          </div>
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="roomType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2 font-semibold">
                        <Home className="h-5 w-5" />
                        Room Type
                      </FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a room type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {roomTypes.map((type) => (
                            <SelectItem key={type} value={type}>
                              {type}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="designStyle"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2 font-semibold">
                        <Paintbrush className="h-5 w-5" />
                        Design Style
                      </FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a design style" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {designStyles.map((style) => (
                            <SelectItem key={style} value={style}>
                              {style}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="userPrompt"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2 font-semibold">
                        <FileText className="h-5 w-5" />
                        Additional Details (Optional)
                      </FormLabel>
                      <FormControl>
                        <Textarea placeholder="e.g., add a large plant in the corner" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <Button type="submit" disabled={isLoading} className="w-full text-lg h-12 font-bold">
                  {isLoading ? <Loader2 className="mr-2 h-6 w-6 animate-spin" /> : <Sparkles className="mr-2 h-6 w-6" />}
                  Generate Design
                </Button>
              </form>
            </Form>
            <Separator className="my-6" />
            <Button variant="outline" className="w-full " onClick={handleDownloadCode} disabled={isDownloading} style={{ display: 'none' }}>
              {isDownloading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Download className="mr-2 h-4 w-4" />
              )}
              Download Source Code
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-8 xl:col-span-9 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>Original Image</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative aspect-video w-full rounded-lg overflow-hidden border-2 border-dashed border-border flex items-center justify-center bg-muted/40">
                {uploadedImage ? (
                  <Image
                    src={uploadedImage}
                    alt="Your original image"
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="text-center text-muted-foreground p-4">
                    <ImageIcon className="h-16 w-16 mx-auto mb-2" />
                    <p>Your uploaded image will appear here.</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>AI Generated Design</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative aspect-video w-full rounded-lg overflow-hidden border-2 border-dashed border-border flex items-center justify-center bg-muted/40">
                {isLoading ? (
                  <div className="flex flex-col items-center text-muted-foreground">
                    <Loader2 className="h-16 w-16 animate-spin text-primary mb-4" />
                    <p className="font-semibold">Generating your design...</p>
                    <p className="text-sm">This can take a moment.</p>
                  </div>
                ) : generatedImage ? (
                  <Image
                    src={generatedImage}
                    alt="AI generated design"
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="text-center text-muted-foreground p-4">
                    <Sparkles className="h-16 w-16 mx-auto mb-2 text-primary" />
                    <p>Your new design will appear here.</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
