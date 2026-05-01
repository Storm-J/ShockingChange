<template>
  <div id="app">
    <nav class="navbar">
      <router-link to="/efficiency">效率看板</router-link>
      <router-link to="/quality">质量看板</router-link>
    </nav>
    <router-view />
  </div>
</template>

<script>
export default {
  name: 'App'
}
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #2c3e50;
}

.navbar {
  display: flex;
  padding: 16px;
  background-color: #f8f9fa;
  border-bottom: 1px solid #dee2e6;
}

.navbar a {
  margin-right: 16px;
  text-decoration: none;
  color: #0d6efd;
  font-weight: bold;
}

.navbar a.router-link-exact-active {
  color: #0d6efd;
  border-bottom: 2px solid #0d6efd;
  padding-bottom: 4px;
}
</style>