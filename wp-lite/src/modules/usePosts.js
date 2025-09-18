import { onMounted, ref } from 'vue'
import { collection, onSnapshot, doc, addDoc, deleteDoc } from "firebase/firestore";
import { db } from './firebase.js';


export function usePosts() {

  const postsFBcollectionRef = 'posts';

  const posts = ref([]);
  const newPostTitle = ref('');

  const showError = ref(false);

  onMounted(() => {
    // Real-time listener for posts collection
    onSnapshot(collection(db, postsFBcollectionRef), (snapshot) => {
      posts.value = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data() }));
    });
  });

  const addPost = async () => {

    if (newPostTitle.value.trim() === '')
  {
      showError.value = true;
      return;
  }

    try {
      await addDoc(collection(db, postsFBcollectionRef), {
        title: newPostTitle.value
      });
      newPostTitle.value = '';
      showError.value = false;
    } catch (error) {
      console.log("Error adding document: ", error);
    }
  }

  const deletePost = async (id) => {
    try {
      console.log("Delete post with ID: ", id);
      const postDoc = doc(db, postsFBcollectionRef, id);
      await deleteDoc(postDoc);
    }
    catch (error) {
      console.log("Error deleting document: ", error);
    }
  }

  return { posts, newPostTitle, showError, addPost, deletePost };
}
