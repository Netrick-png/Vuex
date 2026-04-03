<template>
  <v-app>
    <v-app-bar :color="appBarColor" elevation="3">
      <v-container class="d-flex align-center">
        <v-app-bar-title class="text-white text-truncate">
          <v-icon icon="mdi-checkbox-marked-circle-outline" class="mr-2"></v-icon>
          Трекер привычек
        </v-app-bar-title>
        
        <v-spacer></v-spacer>
        
        <div class="nav-desktop">
          <v-btn 
            :to="{ name: 'home' }" 
            variant="text" 
            class="text-white"
            :class="{ 'active-nav': $route.name === 'home' }"
          >
            <v-icon start icon="mdi-home"></v-icon>
            Главная
          </v-btn>
          
          <v-btn 
            :to="{ name: 'settings' }" 
            variant="text" 
            class="text-white"
            :class="{ 'active-nav': $route.name === 'settings' }"
          >
            <v-icon start icon="mdi-cog"></v-icon>
            Настройки
          </v-btn>
        </div>
        
        <div class="nav-mobile">
          <v-btn 
            :to="{ name: 'home' }" 
            icon="mdi-home"
            variant="text" 
            class="text-white"
            :class="{ 'active-nav-mobile': $route.name === 'home' }"
          ></v-btn>
          
          <v-btn 
            :to="{ name: 'settings' }" 
            icon="mdi-cog"
            variant="text" 
            class="text-white"
            :class="{ 'active-nav-mobile': $route.name === 'settings' }"
          ></v-btn>
        </div>
      </v-container>
    </v-app-bar>

    <v-main :class="mainBgClass">
      <v-container fluid style="min-height: calc(100vh - 64px);">
        <router-view />
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup>
import { computed } from 'vue'
import { useTheme } from 'vuetify'

const theme = useTheme()

const appBarColor = computed(() => {
  return theme.global.name.value === 'dark' ? '#1E1E1E' : 'primary'
})

const mainBgClass = computed(() => {
  return theme.global.name.value === 'dark' ? 'bg-grey-darken-4' : 'bg-grey-lighten-4'
})
</script>

<style scoped>
.nav-desktop {
  display: flex;
  gap: 8px;
}

.nav-mobile {
  display: none;
  gap: 4px;
}

.active-nav {
  background-color: rgba(255, 255, 255, 0.2);
  border-radius: 8px;
}

.active-nav-mobile {
  background-color: rgba(255, 255, 255, 0.2);
  border-radius: 8px;
}

.v-btn {
  text-transform: none;
  font-weight: 500;
  min-width: auto;
}

@media (max-width: 600px) {
  .nav-desktop {
    display: none;
  }
  
  .nav-mobile {
    display: flex;
  }
  
  .v-app-bar-title {
    font-size: 1rem;
    max-width: 180px;
  }
}

@media (max-width: 400px) {
  .v-app-bar-title {
    font-size: 0.9rem;
    max-width: 140px;
  }
}
</style>