import express from "express";
import StoreRoutes from "./store.routes.js";

const Router = express.Router();

Router.use('/store', StoreRoutes);

export default Router;