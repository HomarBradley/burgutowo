import { drizzle } from "drizzle-orm/mysql2";
import { boardMembers, boardCredentials } from "./drizzle/schema";
import bcrypt from "bcryptjs";

const db = drizzle(process.env.DATABASE_URL!);

const members = [
  { name: "Adonis", role: "Chief of Burgutowo", roleColor: "orange", avatarFilename: "adonis.png", displayOrder: 1 },
  { name: "Zeus", role: "Chief Administrator", roleColor: "1abc9c", avatarFilename: "zeus.png", displayOrder: 2 },
  { name: "Radzio", role: "Helper", roleColor: "8d0000", avatarFilename: "radzio.png", displayOrder: 3 },
  { name: "Homar", role: "Secretary", roleColor: "61376e", avatarFilename: "homar.png", displayOrder: 4 },
  { name: "Suszara", role: "Secretary", roleColor: "61376e", avatarFilename: "suszara.png", displayOrder: 5 },
  { name: "Plarek", role: "Secretary of Treasury", roleColor: "a159bd", avatarFilename: "plarek.png", displayOrder: 6 },
  { name: "Misia", role: "Director of Media Embassy", roleColor: "206694", avatarFilename: "misia.png", displayOrder: 7 },
  { name: "Lenia", role: "Deputy Director of Media Embassy", roleColor: "206694", avatarFilename: "lenia.png", displayOrder: 8 },
];

async function seed() {
  console.log("Seeding board members...");
  
  for (const member of members) {
    await db.insert(boardMembers).values(member);
  }
  
  console.log("Creating test account for Misia...");
  const passwordHash = await bcrypt.hash("123", 10);
  
  await db.insert(boardCredentials).values({
    username: "Misia",
    passwordHash,
    boardMemberId: 7, // Misia's ID
  });
  
  console.log("Seed completed!");
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
