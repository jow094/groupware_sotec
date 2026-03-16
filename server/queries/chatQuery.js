export async function selectChatQuery(db) {
  const query = `
                  SELECT C.*,U.USER_ID,U.USER_NICK 
                  FROM CHAT C
                  LEFT JOIN USER U ON C.USER_KEY = U.USER_KEY
                  ORDER BY DATE_TIME ASC
                  `;
  const [rows] = await db.query(query);
  return rows;
}

export async function insertChatQuery(db, userKey, userIp, chatContent) {
  const query = `
                  INSERT CHAT(USER_KEY,USER_IP,CHAT_CONTENT,DATE_TIME) VALUES (?,?,?,now())
                `;
  const [result] = await db.query(query, [userKey, userIp, chatContent]);
  return result.insertId;
}
