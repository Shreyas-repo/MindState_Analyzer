# Mindful Wellbeing Frontend

React-based frontend for the Mental Health Assessment & Disease Prediction Platform.

## About This Project

Mindful Wellbeing is a comprehensive web application designed to help users assess their mental health using machine learning models. The platform provides personalized mental health recommendations, tracks trends over time, and offers condition-specific remedies.

## Getting Started

### Prerequisites
- Node.js 14+ 
- npm or yarn

### Installation

1. Install dependencies
   ```bash
   npm install
   ```

2. Start development server
   ```bash
   npm start
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser

3. Build for production
   ```bash
   npm run build
   ```

## Available Scripts

### `npm start`
Runs the app in development mode. Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

### `npm test`
Launches the test runner in interactive mode.

### `npm run build`
Builds the app for production. The build is optimized and ready to deploy.

## Key Features

- **Mental Health Quiz**: 53-question assessment based on BSI-53
- **Dashboard**: View personalized mental health scores and trends
- **Analytics**: Geographic visualization and statistics by demographics
- **Remedies**: Personalized treatment recommendations
- **AI Chatbot**: Mental health support from therapist AI
- **User Profile**: Track history and manage personal information

## Project Structure

```
src/
├── pages/           # Page components (Home, Quiz, Profile, etc.)
├── components/      # Reusable UI components
├── remedies/        # Condition-specific remedy pages
├── context/         # React Context for state management
└── assets/          # Static files and styles
```

## Environment Variables

Create `.env.development` and `.env.production` files:
```
REACT_APP_API_URL=http://localhost:5000 (dev)
REACT_APP_API_URL=https://your-backend.onrender.com (prod)
REACT_APP_ENV=development
```

## Deployment

See main [README.md](../README.md) for Render deployment instructions.

## Learn More

- [Create React App Documentation](https://facebook.github.io/create-react-app/docs/getting-started)
- [React Documentation](https://reactjs.org/)

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
