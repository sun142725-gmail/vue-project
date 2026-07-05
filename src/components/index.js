import BaseButton from './BaseButton.vue'
import BaseCard from './BaseCard.vue'
import BaseEmpty from './BaseEmpty.vue'
import BaseFormItem from './BaseFormItem.vue'
import BaseImage from './BaseImage.vue'
import BaseList from './BaseList.vue'
import BaseLoading from './BaseLoading.vue'
import BaseModal from './BaseModal.vue'
import BaseScroll from './BaseScroll.vue'
import BaseSwiper from './BaseSwiper.vue'
import BaseTabs from './BaseTabs.vue'
import BaseTag from './BaseTag.vue'

const components = {
  BaseButton,
  BaseCard,
  BaseEmpty,
  BaseFormItem,
  BaseImage,
  BaseList,
  BaseLoading,
  BaseModal,
  BaseScroll,
  BaseSwiper,
  BaseTabs,
  BaseTag
}

export default {
  install(app) {
    Object.entries(components).forEach(([name, component]) => {
      app.component(name, component)
    })
  }
}

export {
  BaseButton,
  BaseCard,
  BaseEmpty,
  BaseFormItem,
  BaseImage,
  BaseList,
  BaseLoading,
  BaseModal,
  BaseScroll,
  BaseSwiper,
  BaseTabs,
  BaseTag
}
