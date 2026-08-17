🍔 Swiggy Clone — Food Delivery Web Application

A responsive Swiggy-inspired food delivery web application built using React.js and Parcel. The project replicates the core user experience of a modern food delivery platform, including restaurant browsing, food menus, search functionality, and cart management.

Disclaimer: This project is developed for educational and portfolio purposes. It is not affiliated with or officially connected to Swiggy.

🚀 Features
🏠 Responsive home page
🔍 Search restaurants and food items
🍽️ Browse restaurant listings
📋 View restaurant menus
🛒 Add food items to cart
➕ Increase food quantity
➖ Decrease food quantity
🗑️ Remove items from cart
💰 Dynamic cart total calculation
📱 Responsive design
⚡ Dynamic rendering using React
🔄 Component-based architecture
🛠️ Tech Stack
Frontend
React.js
JavaScript (ES6+)
HTML5
CSS3
Tailwind CSS (if used in your project)
Build Tool
Parcel
Development Tools
Git
GitHub
VS Code
Chrome Developer Tools
📂 Project Structure
Swiggy/
│
├── .parcel-cache/
│
├── dist/
│
├── node_modules/
│
├── src/
│   │
│   ├── Components/
│   │   ├── Header/
│   │   ├── RestaurantCard/
│   │   ├── FoodCard/
│   │   ├── RestaurantMenu/
│   │   └── ...
│   │
│   ├── dist/
│   │
│   ├── Stored/
│   │   └── ...
│   │
│   ├── Utils/
│   │   └── ...
│   │
│   ├── App.js
│   ├── index.css
│   └── index.html
│
├── .gitignore
├── .postcssrc
├── package.json
├── package-lock.json
└── readme.md
📁 Folder Description
Folder/File	Purpose
src/	Contains the main application source code
Components/	Contains reusable React components
Stored/	Contains stored/static application data used by the project
Utils/	Contains utility functions and helper files
dist/	Production/build output
.parcel-cache/	Parcel's cached build files
node_modules/	Installed project dependencies
App.js	Main React application component
index.css	Global styling
index.html	HTML entry point
package.json	Project configuration and dependencies
.gitignore	Specifies files/folders ignored by Git
.postcssrc	PostCSS configuration
readme.md	Project documentation

node_modules, .parcel-cache, and generated dist files generally should not be committed to GitHub unless your project specifically requires them.

🏗️ Application Architecture

The application follows a component-based React architecture.

                    Swiggy Clone
                         │
                         ▼
                      App.js
                         │
          ┌──────────────┼──────────────┐
          ▼              ▼              ▼
       Header       Restaurant List    Other UI
                         │
                         ▼
                  Restaurant Card
                         │
                         ▼
                  Restaurant Menu
                         │
                         ▼
                     Food Card
                         │
                         ▼
                    Add to Cart
                         │
                         ▼
                       Cart
⚙️ How to Run the Project
1. Clone the Repository
git clone YOUR_GITHUB_REPOSITORY_URL
2. Open the Project
cd Swiggy
3. Install Dependencies
npm install
4. Start the Parcel Development Server
npx parcel src/index.html

After starting the server, Parcel will provide a local URL such as:

http://localhost:1234

Open the URL in your browser.

📦 Available Scripts

If your package.json contains the following scripts, you can use:

npm start

or

npm run start

If there is no start script, use:

npx parcel src/index.html
🔄 Application Flow
User Opens Website
        │
        ▼
    Home Page
        │
        ├── Search Restaurant/Food
        │
        ├── Browse Restaurants
        │
        ▼
 Restaurant Selection
        │
        ▼
  Restaurant Menu
        │
        ▼
   Select Food Item
        │
        ▼
     Add to Cart
        │
        ▼
   Update Quantity
        │
        ▼
    Cart Summary
🧩 Main Components
Header

The header provides the main navigation and allows users to access different sections of the application.

Restaurant Cards

Restaurant cards display information such as:

Restaurant name
Rating
Cuisine
Delivery information
Location
Restaurant image
Restaurant Menu

The restaurant menu displays the available food items for a selected restaurant.

Each food item can contain:

Food name
Food description
Price
Food image
Add-to-cart option
Cart

The cart manages the food items selected by the user.

Users can:

Add items
Remove items
Increase quantity
Decrease quantity
View total price
🧠 React Concepts Used

This project helped me practice important React concepts such as:

Functional Components
JSX
Props
State Management
React Hooks
Event Handling
Conditional Rendering
Component Reusability
Dynamic Rendering
Data Passing Between Components
Routing (if implemented)
API/Data Fetching (if implemented)
🎯 Project Objectives

The main objectives of this project were:

To understand how a real-world food delivery application works.
To strengthen React.js fundamentals.
To build reusable React components.
To practice state management.
To implement restaurant and food menu functionality.
To implement shopping cart functionality.
To create a responsive user interface.
To gain practical experience with Parcel.
To improve Git and GitHub workflow.
📱 Responsive Design

The application is designed to work across different screen sizes:

💻 Desktop
💻 Laptop
📱 Mobile
📟 Tablet

Responsive styling allows the interface to adapt according to the user's screen size.

🔮 Future Improvements

The following features can be added in future versions:

🔐 User authentication
👤 User profile
💳 Online payment
📦 Order placement
📍 Live order tracking
🗺️ Location-based restaurant discovery
⭐ Restaurant reviews and ratings
❤️ Favorite restaurants
📜 Order history
🔔 Order notifications
🏪 Restaurant owner dashboard
🛠️ Admin dashboard
🤖 AI-based food recommendations
📸 Screenshots

You can add your project screenshots here:

screenshots/
│
├── home.png
├── restaurant.png
├── menu.png
├── search.png
└── cart.png

Then add them to the README:

![Home Page](screenshots/home.png)
📚 What I Learned

Through this project, I gained practical experience in building a real-world React application and learned how to organize an application using reusable components.

I also improved my understanding of:

React.js
JavaScript
Component architecture
State management
Responsive UI
Parcel
Git & GitHub
Frontend project structure
👨‍💻 Author

Prajwal Vijay Kumbhare

CSE — Data Science

Interests
Software Development
Full-Stack Development
Data Science
AI/ML
DSA & Problem Solving
⭐ Support

If you found this project useful, consider giving the repository a ⭐ on GitHub.

Made with ❤️ using React.js