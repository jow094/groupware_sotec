import { Chat } from "../types/Chat";
import api from "../utils/api";

export const selectChat = async (): Promise<Chat[]> => {
  const response = await api.get<Chat[]>("/chat");
  return response.data;
};

export const insertChat = async (userKey:number, userId:string, userNick:string, chatContent: string) => {
  const response = await api.post("/chat", { userKey:userKey, userId:userId, userNick:userNick, chatContent:chatContent });
  return response;
};
