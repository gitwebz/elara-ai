# Elara Interior AI

Welcome to Elara Interior AI, your personal AI-powered design assistant. This project was developed by Ayesha, Kashaf, and Ifra for their final year university project. It uses Google's Gemini API to transform photos of your rooms into stunning new designs based on your chosen styles.

This is a [Next.js](https://nextjs.org/) project using Google's Gemini API for AI integration and [shadcn/ui](https://ui.shadcn.com/) for components.

## Getting Started

Follow these instructions to get the project running on your local machine for development and testing purposes.

### Prerequisites

*   Node.js (v20 or later)
*   npm or a compatible package manager
*   A Google AI API Key

### Installation & Setup

1.  **Download and Extract the Source Code:**
    Use the "Download Source Code" button in the app to get a zip file of the project. Unzip it on your computer.
    ```bash
    # Example:
    # unzip elara-interior-ai-source.zip
    cd elara-interior-ai-source
    ```

2.  **Install Dependencies:**
    Install all the required npm packages. This command reads the `package.json` file and downloads the necessary libraries into the `node_modules` folder.
    ```bash
    npm install
    ```

3.  **Set Up Environment Variables:**
    You'll need a Google AI API key for the generative features.
    - Create a file named `.env` in the root of the project. You can copy the example file: `cp .env.example .env`
    - Open the `.env` file and add your Google AI API key. You can get one from [Google AI Studio](https://aistudio.google.com/app/apikey).
    ```
    GOOGLE_API_KEY="YOUR_API_KEY_HERE"
    ```

4.  **Run the Development Server:**
    Start the Next.js application.
    ```bash
    npm run dev
    ```
    Your app will be available at [http://localhost:9002](http://localhost:9002). The AI features will work directly within the app.

### Pushing to GitHub

Once the project is running on your computer, you can push it to your GitHub repository.

1.  **Initialize Git:**
    In your project folder, initialize a new Git repository. This command sets up a 'main' branch, which is the standard.
    ```bash
    git init -b main
    git add .
    git commit -m "Initial commit of Elara Interior AI"
    ```

2.  **Create a Repository on GitHub:**
    Go to [GitHub](https://github.com/new) and create a new repository. **Do not** initialize it with a README, license, or .gitignore file, as your project already has these.

3.  **Link and Push:**
    Link your local repository to the remote one on GitHub and push your code. Replace the example URL with your own repository's URL.
    ```bash
    # Example using the URL you provided:
    git remote add origin https://github.com/gitwebz/Ai-interior-.git
    git push -u origin main
    ```

### Deploying to Vercel

1.  **Sign up and Import:**
    - Go to [Vercel](https://vercel.com/new).
    - Sign up or log in with your GitHub account.
    - Click "Import Git Repository" and select your new GitHub repository (`Ai-interior-` in your case).

2.  **Configure Project:**
    - Vercel will detect that it's a Next.js project and configure the build settings automatically.
    - Go to the "Environment Variables" section in your Vercel project settings.
    - Add your `GOOGLE_API_KEY` with the same value from your local `.env` file. This is crucial for the deployed app to work.

3.  **Deploy:**
    - Click the "Deploy" button.
    - Vercel will build and deploy your project. You'll be given a public URL once it's complete.
