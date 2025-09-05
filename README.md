CodeGenerator - IEC 61131-3 Industrial Code Generator


A modern web application that transforms natural language descriptions into IEC 61131-3 compliant industrial automation code using AI.

🌟 Features
Multi-Language Support: Generate code in ST, FBD, SFC, or IL formats

Natural Language Processing: Convert plain English descriptions to industrial code

Clean UI/UX: Intuitive interface with responsive design for all devices

One-Click Copy: Easily copy generated code to clipboard

OpenAI Integration: Powered by GPT-4o-mini for accurate code generation

Professional Design: Modern gradient design with code-themed aesthetics

🚀 Quick Start
Prerequisites
Node.js (version 14 or higher)

npm or yarn package manager

OpenAI API key

Installation
Clone the repository:

bash
git clone <https://github.com/ravinnallasamy/codegenerator>
cd codegenerator
Install dependencies:

bash
npm install
Set up environment variables:

Create a .env file in the root directory

Add your OpenAI API key:

text
REACT_APP_OPENAI_API_KEY=your_openai_api_key_here
Start the development server:

bash
npm start
Open http://localhost:3000 to view the application in your browser.

🛠️ Available Scripts
npm start - Runs the app in development mode

npm test - Launches the test runner in interactive watch mode

npm run build - Builds the app for production to the build folder

npm run eject - Ejects from Create React App (one-way operation)

📋 How to Use
Describe Your Logic: Enter a description of your industrial automation logic in the text area

Select Language: Choose your desired output language (ST, FBD, SFC, or IL)

Generate Code: Click "Generate Code" to create IEC 61131-3 compliant code

Copy & Use: Use the "Copy" button to transfer the generated code to your clipboard

Example Inputs:
"Create a function block that calculates the average of three analog inputs"

"Implement a motor start/stop circuit with emergency stop functionality"

"Write a PID controller for temperature regulation"

🎨 Supported Languages
ST (Structured Text): High-level textual language similar to Pascal

FBD (Function Block Diagram): Graphical language using function blocks

SFC (Sequential Function Chart): For sequential processes and state machines

IL (Instruction List): Low-level assembly-like language

🚀 Deployment
Netlify Deployment (Recommended)
Build the project:

bash
npm run build
Deploy to Netlify:

Option A: Drag and drop the build folder to Netlify Drop

Option B: Connect your GitHub repository for continuous deployment

Set environment variables in Netlify dashboard:

REACT_APP_OPENAI_API_KEY - Your OpenAI API key

Other Deployment Options
Vercel: Run npx vercel in your project directory

GitHub Pages: Use the gh-pages package

Traditional hosting: Upload the build folder contents to your web server

🔧 Environment Variables
Variable Name	Description	Required
REACT_APP_OPENAI_API_KEY	Your OpenAI API key for code generation	Yes
🏗️ Project Structure
text
codegenerator/
├── public/
│   ├── index.html          # Main HTML template
│   ├── favicon.ico         # Application favicon
│   └── manifest.json       # PWA manifest
├── src/
│   ├── App.js              # Main application component
│   ├── App.css             # Application styles
│   ├── index.js            # Application entry point
│   └── index.css           # Global styles
├── .env                    # Environment variables (create this)
├── .gitignore             # Git ignore rules
└── package.json           # Dependencies and scripts
🔒 Security Notes
API keys are handled through environment variables

Never commit sensitive information to version control

Consider using serverless functions for production deployment

🤝 Contributing
Fork the project

Create your feature branch (git checkout -b feature/AmazingFeature)

Commit your changes (git commit -m 'Add some AmazingFeature')

Push to the branch (git push origin feature/AmazingFeature)

Open a Pull Request

📝 License
This project is licensed under the MIT License - see the LICENSE file for details.

🙏 Acknowledgments
OpenAI for providing the powerful language model API

Create React App for the development foundation

Font Awesome for the comprehensive icon set

Netlify for easy deployment options

📞 Support
If you have any questions or issues, please open an issue in the GitHub repository.