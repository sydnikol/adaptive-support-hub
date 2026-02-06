// Main entry point - start the server
import AdaptiveSupportHub from './index';

const server = new AdaptiveSupportHub();

server.start().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});
