> The diagram illustrates how client requests are initially received by the Node.js master process, which then distributes them across multiple worker processes. Each worker runs an independent instance of the Express application and interacts with the shared MongoDB database.

## Load Handling Approach
The primary load handling mechanism implemented is **Node.js Clustering**. This fulfills the requirement of implementing custom logic to manage load balancing and ensure smooth performance.

**Logic:**
1.  **Master Process:** When `server.js` is executed, the `cluster.isMaster` check identifies it as the master process.
2.  **Worker Forking:** The master process determines the number of available CPU cores (`os.cpus().length`) and then forks a corresponding number of worker processes. This allows us to utilize all available CPU resources.
3.  **Independent Express Instances:** Each worker process runs an entirely independent instance of the Express application, including its own separate MongoDB connection. This isolation helps prevent a single point of failure within the application logic.
4.  **Automatic Load Distribution:** The Node.js `cluster` module inherently performs **round-robin load balancing** by default. Incoming network connections (HTTP requests) are efficiently distributed among the active worker processes, spreading the computational load.
5.  **Fault Tolerance:** The master process continuously monitors its workers. If a worker process crashes or exits unexpectedly, the master detects this (`cluster.on('exit', ...)`) and automatically forks a new worker to replace it. This self-healing mechanism significantly improves the API's resilience and ensures continuous service availability.

This approach effectively leverages multi-core processors, allowing the Node.js application to handle a significantly higher number of concurrent requests than a single-process (single-threaded) Node.js server could, directly addressing the scalability objective.

## Getting Started

### Prerequisites
-   Node.js (LTS version recommended)
-   npm (comes with Node.js)
-   MongoDB (local instance or cloud service like MongoDB Atlas)
-   `hey` (or `wrk`, `loadtest`, `artillery`) for load testing. If you have Go installed, you can install `hey` with `go install github.com/rakyll/hey@latest`.

### Installation
1.  Clone the repository or create the file structure as described in the steps above.
2.  Navigate to the project directory:
    ```bash
    cd scalable-api
    ```
3.  Install dependencies:
    ```bash
    npm install
    ```
4.  Create a `.env` file in the project root with your MongoDB connection string and desired port:
    ```dotenv
    # .env
    PORT=3000
    MONGODB_URI=mongodb://localhost:27017/scalable_db # Or your MongoDB Atlas connection string
    ```

### Running the API
To start the API with clustering enabled, which is our optimized setup:
```bash
npm run dev