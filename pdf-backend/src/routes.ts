import convertRoute from "./routes/convert.route.js";
const routesInit = (app: any) => {
    app.use("/convert", convertRoute);
}
export default routesInit;