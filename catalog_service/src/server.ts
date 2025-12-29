import expressApp from "./exressApp";
import { logger } from "./utils";

const PORT = process.env.PORT || 6161;

export const StartServer = async () => {
  expressApp.listen(PORT, () => {
    logger.info(`listening on ${PORT}`);
  });

  process.on("uncaughtException", async (err) => {
    logger.error(err);
    process.exit(1);
  });
};

StartServer().then(() => {
  logger.info("server is up");
});


