import { selectChatQuery,insertChatQuery } from "../queries/chatQuery.js";

export async function selectChatService(db) {
  try {
    const messages = await selectChatQuery(db); // ✅ 모델에서 반환받기
    return messages; // ✅ 컨트롤러에서 반환
  } catch (err) {
    console.error("Get messages error:", err);
    return []; // 실패 시 빈 배열 반환
  }
}

export async function insertChatService(db, userKey, userIp, chatContent) {
  try {
    const result = await insertChatQuery(db, userKey, userIp, chatContent);
    return result;
  } catch (err) {
    console.error("send msg error:", err);
  }
}
