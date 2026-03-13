import express from 'express';
import { createList, deleteList,  getAllLists,  getList, likeList, updateList } from '../controllers/listController.js';

const listRouter = express.Router();

listRouter.post("/",createList);
listRouter.get("/",getList);
listRouter.get("/travel",getAllLists);
listRouter.post("/like/:id", likeList);
listRouter.put("/:id",updateList);
listRouter.delete("/:id",deleteList);

export default listRouter;