// Script to hash passwords for database insertion
import bcrypt from 'bcryptjs';

// Passwords to hash
const passwords = {
  admin: 'admin123',
  user: 'password123'
};

console.log('\n🔐 Password Hashing Tool\n');
console.log('=' .repeat(50));

for (const [key, password] of Object.entries(passwords)) {
  const hash = bcrypt.hashSync(password, 10);
  console.log(`\n${key.toUpperCase()}:`);
  console.log(`  Plain: ${password}`);
  console.log(`  Hash:  ${hash}`);
}

console.log('\n' + '='.repeat(50));
console.log('\n📋 Use these hashes in your database:');
console.log('\nFor Admin table:');
console.log(`UPDATE Admin SET password = '${bcrypt.hashSync('admin123', 10)}' WHERE email = 'admin@electrostore.com';`);
console.log('\nFor Customer table:');
console.log(`UPDATE Customer SET password = '${bcrypt.hashSync('password123', 10)}' WHERE email = 'john@example.com';`);
console.log('\n✅ Done!\n');
