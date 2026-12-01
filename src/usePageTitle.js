import { useEffect } from 'react'
import { site } from './portfolio'

const usePageTitle = (title) => {
  useEffect(() => {
    document.title = title ? `${title} | ${site.name}` : site.name
  }, [title])
}

export default usePageTitle
