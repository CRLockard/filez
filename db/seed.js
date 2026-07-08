import db from "#db/client";

await db.connect();
await seed();
await db.end();

console.log("🌱 Database seeded.");

async function seed() {
  await db.query(`
    DELETE FROM files;
    DELETE FROM folders;
  `);

  const { rows: folders } = await db.query(`
    INSERT INTO folders (name)
    VALUES
      ('Documents'),
      ('Pictures'),
      ('Music')
    RETURNING *;
  `);

  const files = [
    // Documents
    {
      name: "resume.pdf",
      size: 500,
      folder_id: folders[0].id,
    },
    {
      name: "taxes.pdf",
      size: 800,
      folder_id: folders[0].id,
    },
    {
      name: "notes.txt",
      size: 200,
      folder_id: folders[0].id,
    },
    {
      name: "report.docx",
      size: 1200,
      folder_id: folders[0].id,
    },
    {
      name: "budget.xlsx",
      size: 900,
      folder_id: folders[0].id,
    },

    // Pictures
    {
      name: "vacation.jpg",
      size: 2000,
      folder_id: folders[1].id,
    },
    {
      name: "family.jpg",
      size: 1500,
      folder_id: folders[1].id,
    },
    {
      name: "birthday.png",
      size: 1000,
      folder_id: folders[1].id,
    },
    {
      name: "pets.jpg",
      size: 700,
      folder_id: folders[1].id,
    },
    {
      name: "sunset.png",
      size: 1300,
      folder_id: folders[1].id,
    },

    // Music
    {
      name: "song1.mp3",
      size: 4000,
      folder_id: folders[2].id,
    },
    {
      name: "song2.mp3",
      size: 3500,
      folder_id: folders[2].id,
    },
    {
      name: "album.zip",
      size: 9000,
      folder_id: folders[2].id,
    },
    {
      name: "podcast.mp3",
      size: 6000,
      folder_id: folders[2].id,
    },
    {
      name: "audio_book.mp3",
      size: 8000,
      folder_id: folders[2].id,
    },
  ];

  for (const file of files) {
    await db.query(
      `
      INSERT INTO files
      (name, size, folder_id)
      VALUES ($1, $2, $3)
      `,
      [file.name, file.size, file.folder_id],
    );
  }
}
