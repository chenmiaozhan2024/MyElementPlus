import { MySelect } from "@my-element/components";
import { useState, useCallback } from "react";

const states = [
  'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California',
  'Colorado', 'Connecticut', 'Delaware', 'Florida', 'Georgia',
  'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa', 'Kansas',
  'Kentucky', 'Louisiana', 'Maine', 'Maryland',
]

const MySelectTest = () => {
  const [test, setTest] = useState('')

  const remoteMethod = useCallback(async (searchValue: string) => {
    // 模拟网络延迟
    await new Promise(resolve => setTimeout(resolve, 500))
    return states
      .filter(s => s.toLowerCase().includes(searchValue.toLowerCase()))
      .map(s => ({ label: s, value: s }))
  }, [])
  const handleFetch = (query) => {
    if (!query) return Promise.resolve([])
    return fetch(`https://api.github.com/search/repositories?q=${query}`).then(res => res.json()).then(({ items }) => {
        return items.slice(0,10).map((item)=>({
          label: item.name,
          value:item.node_id
        }))
    })
  }

  return (
    <MySelect
      modelValue={test}
      onUpdateModelValue={setTest}
      placeholder="请输入州名搜索"
      clearable
      filterable
      remote
      remoteMethod={handleFetch}
    />
  )
}

export default MySelectTest