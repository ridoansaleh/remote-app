<template>
  <div class="remote-app">
    <h2>Remote App</h2>

    <nav class="remote-nav">
      <RouterLink to="/">Remote Home</RouterLink>
      <RouterLink to="/users">Users</RouterLink>
      <RouterLink to="/settings">Settings</RouterLink>
    </nav>

    <RouterView />
  </div>
</template>

<style>
.remote-app {
  padding: 24px;
  border: 2px dashed #42b883;
  border-radius: 12px;
}

.remote-nav {
  display: flex;
  gap: 16px;
  margin-bottom: 20px;
}

.remote-nav a {
  color: #2c3e50;
  text-decoration: none;
}

.remote-nav a.router-link-active {
  color: #42b883;
  font-weight: bold;
}
</style>