<script setup lang ="ts">
const { t } = useI18n()
const props = defineProps<{
  modelValue: boolean
}>()

const emit = defineEmits<{
   'update:modelValue': [value:boolean],
   'closeTask':[]
}>()


function closeModal(){
  emit('update:modelValue',false)
}

</script>

<template>
 <div class="warning-container" v-if="props.modelValue">
  <div class="warning-backdrop" @click="closeModal"></div>
    <div class="warning-content">
      <h1 class="text-center main-header">{{ t('closeTask.title') }}</h1>
      <div class="warning-text">
        <h4>{{ t('closeTask.description') }}</h4>
      </div>
      <div class="warning-footer">
        <button class="insomnia-btn " @click="closeModal">{{ t('closeTask.cancel') }}</button>
        <button class="insomnia-btn btn-close-task" @click="emit('closeTask')">{{ t('closeTask.confirm') }}</button>
      </div>
    </div>
 </div>
</template>
<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Exo+2:wght@400;500;600;700&family=Russo+One&family=Share+Tech+Mono&family=Tektur:wght@500;600;700&display=swap');
.warning-container {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    height: 100%;
    position: fixed;
    inset: 0;
    z-index: 9999;
}
.warning-content {
  position: relative;
  z-index: 1;
  display: flex;
  padding: 20px;
  width: min(800px, calc(100vw - 40px)); 
  height: min(350px, calc(100vh - 40px)); 
  overflow: auto;
  flex-direction: column;
  align-items: center;
  background-color: #121214; 
  border: 1px solid #D8BFD8; 
  box-shadow: 0 0 30px rgba(139, 0, 0, 0.4); 
  border-radius: 8px;
  color: #d1d1d1;
}

.main-header {
  font-family: 'Oswald', sans-serif;
  text-transform: uppercase;
  letter-spacing: 2px;
  color: #ff3333; 
  font-size: 1.8rem;
  margin-bottom: 20px;
  text-shadow: 0 0 15px rgba(255, 51, 51, 0.5);
}

.warning-text h4 {
  font-family: 'Libre Franklin', sans-serif;
  font-weight: 400;
  line-height: 1.5;
  color: #a0a0a0; 
  margin: 0;
}

.warning-footer {
  display: flex;
  justify-content: space-between;
  width: 100%;
  padding: 10px;
  margin-top: auto;
  color:black;
}

.warning-backdrop{
  position: absolute;
  inset: 0;
  z-index: 0;
  background: rgba(0, 0, 0, 0.35);
  backdrop-filter: blur(2px);
}

.warning-text{
 display: flex;
  flex-grow: 1; 
  align-items: center;
  text-align: center;
  max-width: 80%;
}

.insomnia-btn.btn-close-task {
  background: #8b0000 !important; 

}


</style>