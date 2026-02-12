
import fs from "fs";
import path from "path";

export type Book = {
  bookNo: number;
  bookName: string;
};

type DbShape = { books: Book[] };

const dbPath = path.join(process.cwd(), "data", "books.json");

// TODO 1: Implement readDb(): DbShape
// - If file not found: create data folder + books.json with { books: [] }
// - Read file text (utf-8) and JSON.parse
function readDb(): DbShape {
  // TODO 1JSON.parse(data) = convert JSON object to JS
  try {
    const data = fs.readFileSync(dbPath, "utf-8");
    return JSON.parse(data);
  } catch (err) {
    // If file doesn't exist or is invalid, create default db
    const defaultDb: DbShape = { books: [] };
    writeDb(defaultDb);
    return defaultDb;
  }
}

// TODO 2: Implement writeDb(db: DbShape)
// - JSON.stringify(db, null, 2) and writeFileSync utf-8
function writeDb(db: DbShape) {
  // TODO 2
  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2), "utf-8");
}

export function readBooks(): Book[] {
  // TODO 3: return readDb().books
  return readDb().books; // TODO 3
}

export function addBook(bookName: string): Book {
  // TODO 4:
  // - read db
  // - find max bookNo
  // - create newBook { bookNo: max+1, bookName }
  // - push, write db
  // - return newBook
  const db = readDb();
  const maxBookNo = Math.max(...db.books.map(b => b.bookNo), 0);
  const newBook: Book = { bookNo: maxBookNo + 1, bookName };
  db.books.push(newBook);
  writeDb(db);
  return newBook;
}

export function deleteBook(bookNo: number): boolean {
  const db = readDb();

  const initialLength = db.books.length;

  db.books = db.books.filter(book => book.bookNo !== bookNo);

  // If length unchanged → book not found
  if (db.books.length === initialLength) {
    return false;
  }

  writeDb(db);
  return true;
}