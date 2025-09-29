import React, { useEffect, useRef, useState } from 'react';
import Presets from './Presets';
import EquilizerBar from './EquilizerBar';
import { svgImages } from '@/assets/utils/utils';
import CustomMuiSlider from './CustomMuiSlider';
import MultiTrackMixer from './TestingMultiTrack';
import { useDispatch, useSelector } from 'react-redux';
import { cutAudio } from '@/helpers/Functionality';
import { setCopyAudio } from '@/redux/Slice';
import AlertInfoModal from './AlertInfoModal';


const EditingArea = ({ modalVisibleCheck, setModalVisibleCheck, showKeyboardChords, loader, selectedTrackIndex, setSelectedTrackIndex, sideBar, setSideBar, parentSideBarIndex, childSideBarIndex, editList, setEditList, setLoader, droppableId }) => {
  const { multiTrackCurrentTime, playedChordList, copyAudio } = useSelector(state => state.user)
  const dispatch = useDispatch()
  const childRef = useRef();
  const presets = [
    // { id: 0, name: 'Reverb', values: { decay: 1.5, preDelay: 20, wetLevel: 0.5, dryLevel: 1.0 } },
    // { id: 1, name: 'Delay', values: { delayTime: 500, feedback: 0.5, wetLevel: 0.5, dryLevel: 1.0 } },
    // { id: 2, name: 'Auto Tune', values: { key: 'C Major', scale: 'Major', responseTime: 50, amount: 0.5 } },
    // { id: 4, name: 'Vocoder', values: { voices: 16, attack: 5, release: 100, wetLevel: 0.5 } },
    // { id: 9, name: 'Low Cut', values: { cutoffFrequency: 80, resonance: 0.5 } },
    // { id: 10, name: 'High Cut', values: { cutoffFrequency: 12000, resonance: 0.5 } },
    { id: 3, name: 'Flanger'},
    { id: 5, name: 'Panning Left' },
    { id: 6, name: 'Panning Right' },
    { id: 7, name: 'Pitch High' },
    { id: 8, name: 'Pitch Low' },
    { id: 11, name: 'Chorus Effect'},
    { id: 12, name: 'High Boost' },
  ]
  const musicBtn = [
    { icon: svgImages?.prevIcon, id: 'backward' },
    { icon: svgImages?.stopIcon, id: 'stop' },
    { icon: svgImages?.playIcon, id: 'play' },
    { icon: svgImages?.nextIcon, id: 'forward' },
  ]
  const [value, setValue] = useState({ value: 0 })
  const [zoom, setZoom] = useState({ value: 0 })
  const [startPositionTrack, setStartPositionTrack] = useState([0, 150, 300])
  const [modalVisible, setModalVisible] = useState(false)
  const handleZoomChange = (val) => {
    setZoom({ value: val });
  };

  const audioCutCopy = async (type) => {
    setModalVisibleCheck(false)
    setLoader(true)
    const response = await cutAudio(editList?.[selectedTrackIndex]?.audioUrl, childRef.current?.currentTime - editList?.[selectedTrackIndex]?.startPosition)
    if (type == 'cut') {
      const updatedEditList = [...editList];
      updatedEditList[selectedTrackIndex] = {
        ...updatedEditList[selectedTrackIndex],
        audioUrl: response?.part1,
      };
      setEditList(updatedEditList)
    }
    const updatedSideBarList = [...sideBar]
    updatedSideBarList[parentSideBarIndex].dropdownItem[childSideBarIndex].apply[selectedTrackIndex] = false
    setSideBar(updatedSideBarList)
    dispatch(setCopyAudio(type == 'cut' ? response?.part2 : response.part1))
  }

  const handleModal = () => {
    const updatedSideBarList = [...sideBar]
    updatedSideBarList[parentSideBarIndex].dropdownItem[childSideBarIndex].apply[selectedTrackIndex] = false
    setSideBar(updatedSideBarList)
    setModalVisible(false)
    setModalVisibleCheck(false)
  }

  useEffect(() => {
    const editAudioIndex = sideBar?.findIndex(item => item?.id == 0)
    const effectsFiltersIndex = sideBar?.findIndex(item => item?.id == 1)
    const pitchShiftingIndex = sideBar?.findIndex(item => item?.id == 2)
    const beatIndex = sideBar?.findIndex(item => item?.id == 7)
    setEditList([
      {
        id: '0',
        audioUrl: editList?.[0]?.audioUrl ? editList?.[0]?.audioUrl : '',
        volume: sideBar?.[editAudioIndex]?.dropdownItem?.[3]?.value[0],
        playbackRate: sideBar?.[pitchShiftingIndex]?.dropdownItem?.[1]?.value[0],
        compress: sideBar?.[effectsFiltersIndex]?.dropdownItem?.[3]?.value[0],
        distortion: sideBar?.[effectsFiltersIndex]?.dropdownItem?.[4]?.value[0],
        reverb: sideBar?.[effectsFiltersIndex]?.dropdownItem?.[0]?.apply[0],
        delay: sideBar?.[effectsFiltersIndex]?.dropdownItem?.[1]?.apply[0],
        equalization: sideBar?.[effectsFiltersIndex]?.dropdownItem?.[2]?.apply[0],
        bass: sideBar?.[beatIndex]?.dropdownItem?.[0]?.value[0],
        gain: sideBar?.[beatIndex]?.dropdownItem?.[1]?.value[0],
        balance: sideBar?.[beatIndex]?.dropdownItem?.[2]?.value[0],
        pitch: sideBar?.[pitchShiftingIndex]?.dropdownItem?.[0]?.value[0],
        startPosition: startPositionTrack?.[0]
      },
      {
        id: '1',
        audioUrl: editList?.[1]?.audioUrl ? editList?.[1]?.audioUrl : '',
        volume: sideBar?.[editAudioIndex]?.dropdownItem?.[3]?.value[1],
        playbackRate: sideBar?.[pitchShiftingIndex]?.dropdownItem?.[1]?.value[1],
        compress: sideBar?.[effectsFiltersIndex]?.dropdownItem?.[3]?.value[1],
        distortion: sideBar?.[effectsFiltersIndex]?.dropdownItem?.[4]?.value[1],
        reverb: sideBar?.[effectsFiltersIndex]?.dropdownItem?.[0]?.apply[1],
        delay: sideBar?.[effectsFiltersIndex]?.dropdownItem?.[1]?.apply[1],
        equalization: sideBar?.[effectsFiltersIndex]?.dropdownItem?.[2]?.apply[1],
        bass: sideBar?.[beatIndex]?.dropdownItem?.[0]?.value[1],
        gain: sideBar?.[beatIndex]?.dropdownItem?.[1]?.value[1],
        balance: sideBar?.[beatIndex]?.dropdownItem?.[2]?.value[1],
        pitch: sideBar?.[pitchShiftingIndex]?.dropdownItem?.[0]?.value[1],
        startPosition: startPositionTrack?.[1]
      },
      {
        id: '2',
        audioUrl: editList?.[2]?.audioUrl ? editList?.[2]?.audioUrl : '',
        volume: sideBar?.[editAudioIndex]?.dropdownItem?.[3]?.value[2],
        playbackRate: sideBar?.[pitchShiftingIndex]?.dropdownItem?.[1]?.value[2],
        compress: sideBar?.[effectsFiltersIndex]?.dropdownItem?.[3]?.value[2],
        distortion: sideBar?.[effectsFiltersIndex]?.dropdownItem?.[4]?.value[2],
        reverb: sideBar?.[effectsFiltersIndex]?.dropdownItem?.[0]?.apply[2],
        delay: sideBar?.[effectsFiltersIndex]?.dropdownItem?.[1]?.apply[2],
        equalization: sideBar?.[effectsFiltersIndex]?.dropdownItem?.[2]?.apply[2],
        bass: sideBar?.[beatIndex]?.dropdownItem?.[0]?.value[2],
        gain: sideBar?.[beatIndex]?.dropdownItem?.[1]?.value[2],
        balance: sideBar?.[beatIndex]?.dropdownItem?.[2]?.value[2],
        pitch: sideBar?.[pitchShiftingIndex]?.dropdownItem?.[0]?.value[2],
        startPosition: startPositionTrack?.[2]
      },
      ...(playedChordList || [])
    ])
  }, [sideBar, startPositionTrack])

  //cut_copy audio
  useEffect(() => {
    if (selectedTrackIndex != null && childRef.current?.currentTime > editList?.[selectedTrackIndex]?.startPosition && childRef.current?.currentTime < editList?.[selectedTrackIndex]?.startPosition + childRef.current?.trackDuration?.[selectedTrackIndex] && (sideBar?.[0]?.dropdownItem[0]?.apply?.[selectedTrackIndex] || sideBar?.[0]?.dropdownItem[1]?.apply?.[selectedTrackIndex])) {
      audioCutCopy(sideBar?.[0]?.dropdownItem[1]?.apply?.[selectedTrackIndex] ? 'copy' : 'cut')
    } else if (selectedTrackIndex != null && modalVisibleCheck) {
      setModalVisible(true)
    }
  }, [sideBar])

  //paste audio
  useEffect(() => {
    if (selectedTrackIndex != null && copyAudio != null && sideBar?.[0]?.dropdownItem[2]?.apply?.[selectedTrackIndex]) {
      setLoader(true)
      const updatedEditList = [...editList];
      updatedEditList[selectedTrackIndex] = {
        ...updatedEditList[selectedTrackIndex],
        audioUrl: copyAudio,
      };
      setEditList(updatedEditList)
      const updatedSideBarList = [...sideBar]
      updatedSideBarList[parentSideBarIndex].dropdownItem[childSideBarIndex].apply[selectedTrackIndex] = false
      setSideBar(updatedSideBarList)
    }
  }, [sideBar])

  useEffect(()=>{
    if(loader){
      setTimeout(() => {
        setLoader(false)
      }, 1500)
    }
  },[loader])
  // h-[calc(100vh-80px)]
  return (
    <>
      {modalVisible && <AlertInfoModal handleClick={handleModal} title={'Warning'} msg={'The audio cannot be cut or copied from this point because the selected point does not lie within the chosen audio track.'} />}
      <div className='h-screen flex flex-col justify-between scrollbar-hide relative overflow-scroll bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#1a042d] from-5%  via-[#1a042d] via-5% to-black to-50% w-[60%]'>
        <div className=''>
          <Presets value={value} setValue={(val) => { setValue({ value: val }) }} presets={presets} selectedTrackIndex={selectedTrackIndex} editList={editList} setEditList={setEditList} />
          {/* <EquilizerBar /> */}
          <MultiTrackMixer sideBar={sideBar} setSideBar={setSideBar} copyAudio={copyAudio} ref={childRef} showKeyboardChords={showKeyboardChords} startPositionTrack={startPositionTrack} setStartPositionTrack={setStartPositionTrack} musicBtn={musicBtn} selectedTrackIndex={selectedTrackIndex} setSelectedTrackIndex={setSelectedTrackIndex} loader={loader} setLoader={setLoader} editList={editList} setEditList={setEditList} zoom={zoom?.value} />
        </div>
        <div className='flex mb-8 gap-44 w-full pl-4'>
          <CustomMuiSlider zoom={true} value={zoom} handleChange={handleZoomChange} min={0} max={300} width='220px' height='5px' />
          {/* <p className='font-normal text-sm leading-[16.94px]'>Duration: 11m : 29s</p> */}
        </div>

      </div>
    </>
  );
};

export default React.memo(EditingArea);