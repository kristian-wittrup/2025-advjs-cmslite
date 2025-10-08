<template>
  <div class="about">
    <h1>This is an post page</h1>

    <input type="text" v-model="newPostTitle" placeholder="Post Title" />
    <button @click="addPost">Add Post</button>
    <span v-if="showError">Have to enter a post title</span>

    <ul>
      <li v-for="post in posts" :key="post.id">
        {{ post.title }}
        {{ post.id }}
        <button @click="deletePost(post.id)">delete</button>

        <!-- part V - like button -->
         <br>
          <span>Likes: {{ post.likes ? post.likes.length : 0 }}
              <br>
              Users who liked:
              <div v-for="user in post.likes" :key="user">{{ user }} </div>
            </span>
        <button @click="toggleLike(post)">
          {{ getLikeButtonLabel(post) }}
        </button>
        <!-- part V - like button -->
        <br><br>
      </li>

    </ul>
  </div>
</template>

<script setup>
import { usePosts } from '../modules/usePosts.js';

const { posts, newPostTitle, showError, addPost, deletePost,
  // part V - like button
  toggleLike, currentUser } = usePosts();

// Move like/unlike label logic here
const getLikeButtonLabel = (post) => {
  // Use currentUser.value instead of currentUser
  if (post.likes && currentUser.value && post.likes.includes(currentUser.value.uid)) {
    return 'Unlike';
  }
  return 'Like';
}
</script>

<style>
@media (min-width: 1024px) {
/*   .about {
    min-height: 100vh;
    display: flex;
    align-items: center;
  } */
}
</style>
