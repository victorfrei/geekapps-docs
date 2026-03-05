import Fastify from "fastify";
import Auth from "./src/routes/auth";
import Users from "./src/routes/users";
import Organizations from "./src/routes/organizations";

const app = Fastify({
  logger: true,
});

app.register(Auth);
app.register(Users);
app.register(Organizations);

// Run the server!
try {
  await app.listen({ port: 3012 });
} catch (err) {
  app.log.error(err);
  process.exit(1);
}
