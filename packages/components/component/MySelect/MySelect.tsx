import {MySelectProps,SelectOption, SelectStates} from './type'
import './style.css'
import classNames from 'classnames'
import MyInput from '../MyInput/MyInput'
import type { InputInstance } from '../MyInput/type'
import MyTooltip from '../MyTooltip/MyTooltip'
import {TooltipInstance} from '../MyTooltip/type'
import MyIcon from '../MyIcon/MyIcon'
import { useState,useRef, useMemo, useEffect } from 'react'
import { isFunction,debounce } from 'lodash-es'

const MySelect=(props:MySelectProps)=>{
  const { modelValue, options, placeholder, disabled, onVisibleChange,
    onChange, onUpdateModelValue, clearable,
    onClear, filterable, filterMethod,remote,remoteMethod } = props
  const safeOptions = useMemo(() => options || [], [options])
  const classes=classNames('my-select',{
    'is-disabled':disabled
  })
   const findOption=(value:string)=>{
    const option =safeOptions.find((option)=>option.value===value)
    return option?option:null
  }
  const [initalOption,setInitalOption]=useState(findOption(modelValue))
  const [innerValue,setInnerValue]=useState(initalOption?initalOption.label:'')
  const [states,setStates]=useState<SelectStates>({
    inputValue:initalOption?initalOption.label:'',
    selectedOption:initalOption,
    mouseHover: false,
    loading: false,
    highightIndex:-1
  })
  const timeOut = useMemo(() => remote ? 300 : 0, [remote])
  
  const popperOptions = {
  modifiers: [
    {
      name: 'offset',
      options: {
        offset: [0, 9],
      },
    },
    {
      name: 'sameWidth',
      enabled: true,
      phase: 'beforeWrite' as const,
      requires: ['computeStyles'],
      fn({ state }: { state: any }) {
        state.styles.popper.width = `${state.rects.reference.width}px`;
      },
    },
  ],
};
  // <MyTooltip></MyTooltip>

  const TooltipRef=useRef<TooltipInstance>(null)
  const InputRef=useRef<InputInstance>(null)
  const [isDropdownShow,setIsDropDownShow]=useState<boolean>(false)
  const controlDropdown=(show:boolean)=>{
    if(show){
      TooltipRef.current?.show()
      if(filterable&&states.selectedOption){
        states.inputValue=''
      }
    }else{
      TooltipRef.current?.hide()
      if(filterable){
        setStates(prev=>({...prev,inputValue:states.selectedOption?states.selectedOption.label:''}))
      }
    }
    setIsDropDownShow(show)
    onVisibleChange?.(show)
  }
  const toggleDropdown=()=>{
    if(props.disabled) return
    //是打开状态
    if(isDropdownShow){
      controlDropdown(false)
    }else{
      controlDropdown(true)
      if(filterable) setFilteredOptions(safeOptions)
    }
  }
  const itemSelect=(e:SelectOption)=>{
    if(e.disabled) return
    setStates({
      inputValue:e.label,
      selectedOption:e,
      mouseHover: true,
      loading:false
    })
    // setInnerValue(e.label)
    onChange?.(e.value)
    onUpdateModelValue?.(e.value)
    controlDropdown(false)
    InputRef.current?.focus()
  }
   const showClearIcon=useMemo(()=>{
    return clearable&&states.mouseHover&&states.selectedOption&&states.inputValue.trim()!==''
  },[clearable,states.mouseHover,states.selectedOption,states.inputValue])
  // const 
  const suffix = (
    <>
      {showClearIcon ? (
        <div className="my-select__clear" onClick={(e) => {
          e.stopPropagation()
          setStates({ inputValue: '', selectedOption: null, mouseHover: false,loading:false })
          onClear?.()
          onChange?.('')
          onUpdateModelValue?.('')
        }}>
          <MyIcon icon="circle-close" />
        </div>
      ) : (
        <MyIcon icon="arrow-down" className={classNames('header-angle', { 'is-active': isDropdownShow })} />
      )}
    </>
  )
 const [filteredOptions,setFilteredOptions]=useState<SelectOption[]>([])
 useEffect(()=>{
  setFilteredOptions(safeOptions)
 },[safeOptions])
 const generateFilterOptions = async (searchValue: string) => {
  if (!filterable) {
    return
  }
  if (filterMethod && isFunction(filterMethod)) {
    setFilteredOptions(filterMethod(searchValue))
  } else if (remote && remoteMethod && isFunction(remoteMethod)) {
    setStates(prev => ({ ...prev, loading: true }))
    try {
      const result = await remoteMethod(searchValue)
      setFilteredOptions(result)
    } catch (e) {
      console.log(e)
    } finally {
      setStates(prev => ({ ...prev, loading: false }))
    }
  } else {
    setFilteredOptions(safeOptions.filter(option => option.label.includes(searchValue)))
  }
 }
 const filteredPlaceHolder=useMemo(()=>{
  return (filterable&&states.selectedOption&&isDropdownShow)?states.selectedOption.label:placeholder
 },[filterable,states.selectedOption,isDropdownShow])
 const handleInput = (value: string) => {
  setStates(prev => ({ ...prev, inputValue: value }))
  generateFilterOptions(value)
  }
  const handleKeyDown = (e: React.KeyboardEvent) => {
    switch (e.key) {
      case 'Enter':
        if (isDropdownShow && states.highightIndex !== undefined && states.highightIndex >= 0) {
          const option = filteredOptions[states.highightIndex]
          if (option && !option.disabled) {
            itemSelect(option)
          }
        } else {
          toggleDropdown()
        }
        break
      case 'Escape':
        if (isDropdownShow) {
          controlDropdown(false)
        }
        break
      case 'ArrowUp':
        e.preventDefault()
        if (filteredOptions.length > 0) {
          setStates(prev => {
            const prevIndex = prev.highightIndex ?? -1
            let nextIndex = prevIndex <= 0 ? filteredOptions.length - 1 : prevIndex - 1
            // 跳过禁用项
            while (nextIndex >= 0 && filteredOptions[nextIndex]?.disabled) {
              nextIndex--
            }
            if (nextIndex < 0) nextIndex = prevIndex
            return { ...prev, highightIndex: nextIndex }
          })
        }
        break
      case 'ArrowDown':
        e.preventDefault()
        if (filteredOptions.length > 0) {
          setStates(prev => {
            const prevIndex = prev.highightIndex ?? -1
            let nextIndex = prevIndex + 1 >= filteredOptions.length ? 0 : prevIndex + 1
            // 跳过禁用项
            while (nextIndex < filteredOptions.length && filteredOptions[nextIndex]?.disabled) {
              nextIndex++
            }
            if (nextIndex >= filteredOptions.length) nextIndex = prevIndex
            return { ...prev, highightIndex: nextIndex }
          })
        }
        break
      default:
        break
    }
  }
 const debounceHandleInput = useMemo(
   () => debounce((value: string) => handleInput(value), timeOut),
   [timeOut]
 )
  const content = states.loading ? (
    <div className="my-select__loading">
      <MyIcon icon="loading" />
    </div>
  ) : filterable && filteredOptions.length === 0 ? (
    <div className="my-select__nodata">no match data</div>
  ) : (
    <ul className='my-select__menu'>
      {filteredOptions.map((item, index) => (
        <li
          key={item.value}
          className={classNames('my-select__menu-item', {
            'is-disabled': item.disabled,
            'is-select': states.selectedOption?.value === item.value,
            'is-highlighted': states.highightIndex === index,
          })}
          id={`select-item-${item.value}`}
          onClick={() => itemSelect(item)}
        >
          {item.label}
        </li>
      ))}
    </ul>
  )
  return (
    <div className={classes} onClick={toggleDropdown} onMouseEnter={() => setStates(prev => ({ ...prev, mouseHover: true }))} onMouseLeave={() => setStates(prev => ({ ...prev, mouseHover: false }))}>
      <MyTooltip placement='bottom-start' manual content={content} ref={TooltipRef} popperOptionsType={popperOptions} onClickOutSide={(visible) => controlDropdown(visible)}>
        <MyInput modelValue={states.inputValue} suffix={suffix}
        placeholder={filteredPlaceHolder} disabled={disabled} readonly={!filterable || !isDropdownShow} ref={InputRef}
        onUpdateModelValue={filterable ? debounceHandleInput : undefined} onKeyDown={handleKeyDown} />
      </MyTooltip>
    </div>
  )

}
export default MySelect