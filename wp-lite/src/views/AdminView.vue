<template>
  <div class="admin">
    <h1>Admin: Edit Posts</h1>
    <!--  Version 2: Only show input field when editing (current version) -->
    <ul>
      <li v-for="post in posts" :key="post.id">
        <!-- If editing this post, show input and save/cancel buttons -->
        <div v-if="editingId === post.id">
          <input v-model="editedTitle" placeholder="Edit title" />
          <button @click="saveEdit(post.id)">Save</button>
          <button @click="cancelEdit">Cancel</button>
        </div>
        <!-- Otherwise, show post title and edit/delete buttons -->
        <div v-else>
          {{ post.title }} (ID: {{ post.id }})
          <button @click="startEdit(post)">Edit</button>
          <button @click="deletePost(post.id)">Delete</button>
        </div>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { usePosts } from '../modules/usePosts.js'

// Use the posts composable for all post logic
const { posts, deletePost, editPost } = usePosts()

// Version 1: Track edited titles for each post
const editedTitles = ref({})

// original version using ternary operator : less code
 const saveEdit = async (id) => {
  // Prefer the per-post editedTitles (version 1).
  // If that isn't set and we're using the single editedTitle (version 2),
  // use editedTitle when editingId matches the post.
  const newTitle = editedTitles.value[id] !== undefined
    ? editedTitles.value[id]
    : (editingId.value === id ? editedTitle.value : '')
  await editPost(id, newTitle)
}

// Version 2: Only show input field when editing (current version)
const editingId = ref(null)
const editedTitle = ref('')

// Start editing a post
const startEdit = (post) => {
  editingId.value = post.id
  editedTitle.value = post.title
}

// Cancel editing
const cancelEdit = () => {
  editingId.value = null
  editedTitle.value = ''
}
</script>

<style>
.admin {
  max-width: 600px;
  margin: auto;
}
</style>
