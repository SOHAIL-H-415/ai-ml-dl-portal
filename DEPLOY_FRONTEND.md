# Frontend Deployment Guide (Vercel)

Now that your backend is running on Render, follow these steps to deploy your frontend.

## Step 1: Get Backend URL
1.  Go to your **Render Dashboard**.
2.  Click on your **ai-learning-poratal** service.
3.  Copy the URL at the top left (it looks like `https://ai-learning-poratal.onrender.com`).
    *   *Note: Remove any trailing slash `/` at the end if present.*

## Step 2: Deploy on Vercel
1.  Go to [Vercel](https://vercel.com/new).
2.  **Import** your `ai-learning-poratal` repository.
3.  **Project Configuration**:
    *   **Framework Preset**: Vite (should be auto-detected).
    *   **Root Directory**: Click `Edit` and select **`client`**. (This is important!)
4.  **Environment Variables**:
    *   Click to expand **Environment Variables**.
    *   **Key**: `VITE_API_URL`
    *   **Value**: Paste your Render URL (from Step 1).
    *   Click **Add**.
5.  Click **Deploy**.

## Step 3: Verify
1.  Once Vercel finishes, click the domain link it generates.
2.  Your app should load and show the curriculum!
