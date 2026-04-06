import { UserController } from './controllers/user.controller';
import { UserView } from './views/user.view';

async function main() {
  UserView.displayHeader('Drizzle MVC - Manual User Entry');

  try {
    // 1. Manually prompt for Name and Email
    const name = await UserView.promptInput('Enter your name: ');
    const email = await UserView.promptInput('Enter your email: ');

    if (!name || !email) {
      console.log('\n❌ Error: Name and email are required!');
      process.exit(1);
    }

    // 2. Pass those values to the Controller to insert
    console.log(`\n⏳ Inserting user ${name}...`);
    const newUser = await UserController.insertUser(name, email);
    UserView.displayUserInserted(newUser);

    // 3. Fetch all users using the Controller
    const allUsers = await UserController.getUsers();
    UserView.displayUsersList(allUsers);

  } catch (error: any) {
    if (error.code === '23505') {
      console.error('\n❌ Error: A user with this email already exists!');
    } else {
      console.error('\n❌ Unexpected error occurred:', error.message || error);
    }
  }

  UserView.displayFooter('Session Finished');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
