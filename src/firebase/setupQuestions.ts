import { ref, set, get } from 'firebase/database';
import { database } from './config';

export const createSubjects = async () => {
  try {
    await set(ref(database, 'questions'), {
      mathematics: { title: 'Mathematics' },
      english: { title: 'English' },
      physics: { title: 'Physics' },
      chemistry: { title: 'Chemistry' },
      biology: { title: 'Biology' },
    });

    const snapshot = await get(ref(database, 'questions'));

    console.log('Questions:', snapshot.val());
  } catch (error) {
    console.log(error);
  }
};