import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

export class UserView {
  static displayUserInserted(user: { name: string; email: string }) {
    console.log(`\n✅ Success! Inserted user: ${user.name} (${user.email})`);
  }

  static displayUsersList(users: { name: string; email: string }[]) {
    console.log('\n--- Current Users List ---');
    if (users.length === 0) {
      console.log('No users found.');
    } else {
      users.forEach((user, index) => {
        console.log(`${index + 1}. ${user.name} - ${user.email}`);
      });
    }
    console.log('--------------------------');
  }

  static displayHeader(title: string) {
    console.log(`\n=== ${title} ===`);
  }

  static displayFooter(title: string) {
    console.log(`=== ${title} ===\n`);
  }

  static async promptInput(question: string): Promise<string> {
    const rl = readline.createInterface({ input, output });
    try {
      const answer = await rl.question(question);
      return answer.trim();
    } finally {
      rl.close();
    }
  }
}
