import expressApp from "./exressApp";

const PORT = process.env.PORT || 6161;

export const StartServer = async () => {
  expressApp.listen(PORT, () => {
    console.log(`listening on ${PORT}`);
  });

  process.on("uncaughtException", async (err) => {
    console.error(err);
    process.exit(1);
  });
};

StartServer().then(() => {
  console.log("server is up");
});


