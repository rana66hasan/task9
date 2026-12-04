# AutoVault

1. Project Overview
    AutoVault – Car Dealership Management System

    AutoVault is a backend system for a modern car dealership, built with Node.js, Express.js, and MongoDB.

    The platform allows visitors to browse available cars, search and filter vehicles based on different criteria, and view detailed car specifications.

    Registered users can manage their profiles, book test drive appointments, and track their booking requests.

    Administrators have full control over the dealership, including managing cars, updating vehicle information, handling test drive requests, and viewing dealership statistics.

    The project follows the MVC architecture to ensure clean code organization, maintainability, and separation of concerns.

*****************************************************************

2. Technologies Used
    Node.js: JavaScript runtime environment.
    Express.js: Backend framework for building RESTful APIs.
    MongoDB: NoSQL database for storing application data.
    Mongoose: ODM library for MongoDB data modeling.
    JWT: Authentication using JSON Web Tokens.
    Dotenv: Managing environment variables.
    Postman: Testing API endpoints.

*****************************************************************

3. Database Design
   3.1 Entities
    The AutoVault system consists of three main entities:
    **User: Represents registered users, including customers and administrators.
    **Car: Represents vehicles available in the dealership, including their details, specifications, prices, and availability.
    **TestDrive: Represents test drive booking requests submitted by users for specific cars.
   
   3.2 Entity Relationships
    The AutoVault system has the following relationships:
    **User – TestDrive (1:N): One user can submit multiple test drive requests, while each request belongs to one user.
    **Car – TestDrive (1:N): One car can be associated with multiple test drive requests, while each request refers to one car.
    The TestDrive entity acts as a link between users and cars through their respective IDs.

   3.3 Entity Properties
    1. User:
        name (String): User's name.
        email (String): User's email address (unique).
        password (String): User's password.
        role (String): User's role (user or admin).
        phone (String): User's phone number (optional).
        avatar (String): Profile image URL (optional).
        createdAt (Date): Account creation date.
        updatedAt (Date): Last update date.

    2. Car:
        brand (String): Car manufacturer.
        model (String): Car model.
        year (Number): Manufacturing year.
        price (Number): Car price in USD.
        mileage (Number): Distance driven in kilometers.
        fuelType (String): Fuel type.
        transmission (String): Transmission type.
        condition (String): Car condition (New or Used).
        color (String): Car color.
        isAvailable (Boolean): Car availability (default: true).
        isFeatured (Boolean): Indicates whether the car is featured.
        images (Array): Array of car image URLs.
        description (String): Car description and features.
        specifications (Object): Detailed specifications, such as engine, horsepower, and seating capacity.
        createdBy (ObjectId): ID of the administrator who added the car.

    3. TestDrive:
        userId (ObjectId): ID of the user who submitted the test drive request.
        carId (ObjectId): ID of the car requested for the test drive.
        requestedDate (Date): Requested test drive date and time.
        status (String): Request status (Pending, Approved, Completed, or Cancelled).
        notes (String): Additional notes provided by the user (optional).
        createdAt (Date): Request creation date.
        updatedAt (Date): Last update date.

*****************************************************************

4. Project Structure
    The project follows the MVC architecture, separating models, controllers, routes, and middlewares to ensure clean code organization, maintainability, and scalability.

*****************************************************************

5. Installation & Setup
    To run the project locally, make sure Node.js and MongoDB are installed, then follow these steps:
    Clone the repository.
        Navigate to the project directory.
    Install dependencies using npm.
    Configure the environment variables in the .env file.
    Start the server.

6. Environment Variables
    The project uses a .env file to store environment variables, such as the server port, database connection URI, and JWT secret key.
    The .env file should not be committed to GitHub to protect sensitive information.

*****************************************************************

7. API Documentation
    This section documents all available API endpoints, including their HTTP methods, paths, purposes, and required access permissions. 
    The endpoints are organized into four main groups:
        Authentication Routes: User registration, login, and profile management.
        Cars Routes: Browsing, adding, updating, and deleting cars.
        Test Drive Routes: Creating, tracking, and managing test drive requests.
        Admin Routes: Managing users and viewing dealership statistics.
    
    7.1 Authentication Routes :
        These routes handle user authentication and account management, including registration, login, logout, retrieving the current user's profile, and updating profile information.
        
        POST /api/auth/signup — Register a new account. (Public)
        POST /api/auth/login — Log in to an account. (Public)
        POST /api/auth/logout — Log out. (Authenticated)
        GET /api/auth/profile — Get the current user's profile. (Authenticated)
        PUT /api/auth/profile — Update profile information. (Authenticated)

    7.2 Cars Routes :
        These routes handle car browsing and management. Visitors can browse, search, filter, and sort cars, while administrators can add, update, delete, and manage car availability.
        
        GET /api/cars — Get cars with search, filtering, sorting, and pagination. (Public)
        GET /api/cars/featured — Get featured cars. (Public)
        GET /api/cars/:id — Get a specific car's details. (Public)
        POST /api/cars — Add a new car. (Admin)
        PUT /api/cars/:id — Update car information. (Admin)
        DELETE /api/cars/:id — Delete a car. (Admin)
        PATCH /api/cars/:id/availability — Update car availability. (Admin)

    7.3 Test Drives Routes
        These routes handle test drive booking requests. Registered users can submit test drive requests and track their own bookings, while administrators can view all requests and update their statuses.
        
        POST /api/test-drives — Submit a test drive request. (Authenticated User)
        GET /api/test-drives/my — Get the current user's test drive requests. (Authenticated User)
        GET /api/test-drives — Get all test drive requests. (Admin)
        PATCH /api/test-drives/:id/status — Update a test drive request's status. (Admin)

    7.4 Admin Routes
        These routes are restricted to administrators and provide access to dealership statistics and user management.
            GET /api/admin/stats — Get dealership statistics, including the number of cars, users, and test drive requests. (Admin)
            GET /api/admin/users — Get the list of registered users. (Admin)

*****************************************************************

8. Error Handling
    The project uses a centralized error handling mechanism to manage errors that may occur during API requests and return clear, consistent responses to clients.
    Instead of handling errors separately in each controller, a global error-handling middleware manages errors in one place.
    The error handling mechanism includes:
        Global Error Middleware: A centralized middleware that catches errors and returns standardized error responses.
        Async Error Handling: Handling errors from asynchronous operations, such as database queries.
        HTTP Status Codes: Using appropriate status codes, such as:
            400 Bad Request — Invalid request data.
            401 Unauthorized — Missing or invalid authentication.
            403 Forbidden — Insufficient permissions.
            404 Not Found — Requested resource not found.
            500 Internal Server Error — Unexpected server-side error.
    Consistent Error Responses: Returning clear error messages in a consistent format.
    Environment-based Error Details: Avoiding exposure of sensitive internal details in production.

*****************************************************************

9. Testing
    The API endpoints are tested using Postman to verify that they work correctly and return the expected responses.
    Testing includes:
        Testing user registration and login.
        Testing protected routes using JWT authentication.
        Verifying user and admin permissions.
        Testing car creation, updating, and deletion.
        Testing test drive requests and status updates.
        Testing error handling and expected error responses.

*****************************************************************

10. Author
    Rana Hasan
    GitHub: rana66hasan