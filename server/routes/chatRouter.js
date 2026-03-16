import express from "express";
import { selectChatService, insertChatService } from "../services/chatService.js";

export default function chatRouter({ db, io }) {
  const router = express.Router();
  console.log("chatRouter run")

  // 핸들러 분리
  const selectChatRouter = async (req, res) => {
    try {
      const chat = await selectChatService(db);
      res.json(chat);
    } catch (err) {
      console.error(err);
      res.status(500).json({ success: false, error: "DB error" });
    }
  };

  const insertChatRouter = async (req, res) => {
    try {
      const { userKey, userId, userNick, chatContent } = req.body;
      const userIp = req.ip;

      if (!userKey) return res.status(400).json({ success: false, error: "No userKey" });

      const chatKey = await insertChatService(db, userKey, userIp, chatContent);

      const newMessage = { chatKey, userKey, userId, userNick, chatContent, userIp, dateTime: new Date() };
      io.emit("chat", newMessage);

      res.json({ success: true });
    } catch (err) {
      console.error(err);
      res.status(500).json({ success: false, error: "Server error" });
    }
  };

    // 라우팅 매핑
  router.get("/", selectChatRouter);
  router.post("/", insertChatRouter);

  return router;
}
