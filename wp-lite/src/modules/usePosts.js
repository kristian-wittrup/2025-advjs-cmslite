import { onMounted, ref } from 'vue'
import { collection, onSnapshot, doc, addDoc, deleteDoc,
  // update, arrayUnion, arrayRemove
  updateDoc, arrayUnion, arrayRemove
 } from "firebase/firestore";
import { db } from './firebase.js';

// data aggregation and methods for posts - part III
import { useAuth } from './useAuth' // Import your auth composable

export function usePosts() {

  // data aggregation and methods for posts - part III
  const { currentUser } = useAuth() // Get current user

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

  // Update addPost to accept imageUrl
  const addPost = async () => {
    if (newPostTitle.value.trim() === '') {
      showError.value = true;
      return;
    }

    try {
      await addDoc(collection(db, postsFBcollectionRef), {
        title: newPostTitle.value,
        // data aggregation and methods for posts - part III
        userId: currentUser.value?.uid, // Attach user ID
        userEmail: currentUser.value?.email // Optional: attach email

        // add "likes" array to each post - part V
        , likes: [] // Initialize with an empty array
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



  // add "likes" array to each post - part V

  // Like or unlike a post
  const toggleLike = async (post) => {
    if (!currentUser.value) return;
    const postDoc = doc(db, postsFBcollectionRef, post.id);
    const userId = currentUser.value.uid;
    const hasLiked = post.likes && post.likes.includes(userId);

// Log the current user object and like status
    console.log("Current user object:", currentUser.value);
    console.log(`User ${userId} has${hasLiked ? ' un' : ' '}liked post ${post.id}`);
    // console could also be written in the if-else below - example below

    try {
      if (hasLiked) {
        await updateDoc(postDoc, {
          likes: arrayRemove(userId)
        });
        //console.log(`User ${userId} has unliked post ${post.id}`);
      } else {
        await updateDoc(postDoc, {
          likes: arrayUnion(userId)
        });
      }
    } catch (error) {
      console.log("Error updating likes: ", error);
    }
  }

  // Edit a post's title by ID
  const editPost = async (id, newTitle) => {
    if (!newTitle.trim()) {
      console.log("Title cannot be empty.");
      return;
    }
    try {
      const postDoc = doc(db, postsFBcollectionRef, id);
      await updateDoc(postDoc, { title: newTitle });
    } catch (error) {
      console.log("Error editing post: ", error);
    }
  }

  return { posts, newPostTitle, showError, addPost, deletePost,
    // add "likes" array to each post - part V
    toggleLike, currentUser,
    editPost // <-- expose editPost
  };
}
