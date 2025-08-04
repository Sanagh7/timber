"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const server_1 = require("@apollo/server");
const express4_1 = require("@apollo/server/express4");
const body_parser_1 = require("body-parser");
const dotenv_1 = __importDefault(require("dotenv"));
const fs_1 = __importDefault(require("fs"));
const schema_1 = require("./graphql/schema");
const resolvers_1 = require("./graphql/resolvers");
const context_1 = require("./graphql/context");
const upload_1 = require("./routes/upload");
// Load environment variables
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 8000;
async function startServer() {
    // Create upload directory if it doesn't exist
    const uploadDir = process.env.UPLOAD_PATH || './uploads';
    if (!fs_1.default.existsSync(uploadDir)) {
        fs_1.default.mkdirSync(uploadDir, { recursive: true });
    }
    // Create Apollo Server
    const server = new server_1.ApolloServer({
        typeDefs: schema_1.typeDefs,
        resolvers: resolvers_1.resolvers,
    });
    await server.start();
    // Configure CORS
    const corsOptions = {
        origin: process.env.CORS_ORIGIN || 'http://localhost:3002',
        credentials: true,
    };
    // Middleware
    app.use((0, cors_1.default)(corsOptions));
    app.use(express_1.default.json({ limit: '10mb' }));
    app.use(express_1.default.urlencoded({ extended: true }));
    // Static file serving for uploads
    app.use('/uploads', express_1.default.static(uploadDir));
    // REST endpoints for file uploads and other non-GraphQL operations
    app.use('/api/upload', upload_1.uploadRouter);
    // Health check endpoint
    app.get('/health', (req, res) => {
        res.json({ status: 'OK', timestamp: new Date().toISOString() });
    });
    // GraphQL endpoint
    app.use('/graphql', (0, body_parser_1.json)(), (0, express4_1.expressMiddleware)(server, {
        context: context_1.createContext,
    }));
    // Start the server
    app.listen(PORT, () => {
        console.log(`🚀 Server ready at http://localhost:${PORT}`);
        console.log(`🎯 GraphQL endpoint: http://localhost:${PORT}/graphql`);
        console.log(`📁 Upload endpoint: http://localhost:${PORT}/api/upload`);
        console.log(`💚 Health check: http://localhost:${PORT}/health`);
    });
}
// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
    console.error('❌ Uncaught Exception:', err);
    process.exit(1);
});
process.on('unhandledRejection', (err) => {
    console.error('❌ Unhandled Rejection:', err);
    process.exit(1);
});
startServer().catch((error) => {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
});
//# sourceMappingURL=index.js.map