import bcrypt from 'bcryptjs';

const password = '010101';
const hashedPassword = bcrypt.hashSync(password, 10);

console.log('Password:', password);
console.log('Hashed:', hashedPassword);
