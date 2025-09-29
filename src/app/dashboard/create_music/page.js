'use client';
import { svgImages } from '@/assets/utils/utils'
import { CutPasteModal } from '@/components/CutPasteModal';
import EditingArea from '@/components/EditingArea';
import Header from '@/components/Header'
import Loader from '@/components/Loader';
import SearchCategory from '@/components/SearchCategory';
import SideBar from '@/components/SideBar';
import { sidebarList } from '@/helpers/constants';
import { fetchAudioFiles, mergeAndDownload } from '@/helpers/DownloadAudio';
import React, { memo, useEffect, useState } from 'react'
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { useSelector } from 'react-redux';

const MemoizedEditingArea = memo(EditingArea);

const page = () => {
  const { multiTrackCurrentTime, playedChordList, copyAudio, loader: isReduxLoader } = useSelector(state => state.user)
  const [search, setSearch] = useState('')
  const [selectedTrackIndex, setSelectedTrackIndex] = useState(null)
  const [editList, setEditList] = useState(null)
  const [sideBar, setSideBar] = useState(sidebarList)
  const [dropdown, setDropdown] = useState([])
  const [audioBuffers, setAudioBuffers] = useState([]);
  const [audioContext, setAudioContext] = useState(null);
  const [loader, setLoader] = useState(false);
  const [parentSideBarIndex, setParentSideBarIndex] = useState(null)
  const [childSideBarIndex, setChildSideBarIndex] = useState(null)
  const [modalVisibleCheck, setModalVisibleCheck] = useState(false)
  const [cutPasteModalVisible, setCutPasteModalVisible] = useState(false)

  const handleSelectTools = (item, parentIndex, childIndex) => {
    if (selectedTrackIndex != null) {
      setParentSideBarIndex(parentIndex)
      setChildSideBarIndex(childIndex)
      if (item?.name == 'Export Music') {
        setLoader(true)
        mergeAndDownload(audioBuffers, audioContext, (val) => setLoader(false))
        return
      }
      if (item?.name == 'Open Modal') {
        setCutPasteModalVisible(!cutPasteModalVisible);
      }
      if (item?.apply) {
        if (selectedTrackIndex != null && !item?.slider) {
          const updatedList = [...sideBar]
          const currentApply = updatedList[parentIndex].dropdownItem[childIndex].apply[selectedTrackIndex]
          updatedList[parentIndex].dropdownItem[childIndex].apply[selectedTrackIndex] = (item?.name == 'Paste' && copyAudio == null) ? false : !currentApply
          setSideBar(updatedList)
          if (item?.name == 'Cut' || item?.name == 'Copy') {
            setModalVisibleCheck(true)
          }
        }
      } else {
        if (dropdown?.find(drop => drop?.name == item?.name)) {
          const filterSelectedTools = dropdown?.filter(drop => drop?.name != item?.name)
          setDropdown(filterSelectedTools)
        } else {
          setDropdown([...dropdown, item])
        }
      }
    }
  }

  const handleDragNDrop = (result) => {
    const { source, destination, draggableId } = result;
    if (destination?.droppableId == 'droppable2' && destination.index < 3) {
      if (editList[destination.index].audioUrl != draggableId) {
        setLoader(true)
      }
      setSelectedTrackIndex(destination.index)
      setDropdown([sideBar[0]])
      const updatedEditList = [...editList]
      updatedEditList[destination.index]['audioUrl'] = draggableId
      setEditList(updatedEditList)
    }
  }

  useEffect(() => {
    setAudioContext(new (window.AudioContext || window.webkitAudioContext)());
  }, []);

  useEffect(() => {
    if (audioContext && editList) {
      fetchAudioFiles(editList, (buffer) => setAudioBuffers(buffer), audioContext);
    }
  }, [audioContext, editList]);

  return (
    <div className='w-full h-screen overflow-hidden'>
      {
        (loader || isReduxLoader) && <Loader />
      }
      {/* <Header /> */}
      <section className='flex justify-between'>

        <SideBar
          selectedTrackIndex={selectedTrackIndex}
          sideBar={sideBar} setSideBar={(items) => setSideBar(items)}
          dropdown={dropdown}
          handleSelectTools={(item, parentIndex, childIndex) => handleSelectTools(item, parentIndex, childIndex)}
        />
        <DndProvider backend={HTML5Backend}>
          <MemoizedEditingArea
            loader={loader}
            modalVisibleCheck={modalVisibleCheck}
            setModalVisibleCheck={setModalVisibleCheck}
            setLoader={(val) => setLoader(val)} editList={editList}
            setEditList={(list) => setEditList(list)}
            selectedTrackIndex={selectedTrackIndex}
            setSelectedTrackIndex={(val) => setSelectedTrackIndex(val)}
            sideBar={sideBar}
            setSideBar={setSideBar}
            parentSideBarIndex={parentSideBarIndex}
            childSideBarIndex={childSideBarIndex}
            droppableId='droppable2'
            showKeyboardChords={dropdown.find(item => item?.name == 'Keyboard Chord')}
          />

          <SearchCategory
            search={search}
            setSearch={(text) => setSearch(text)}
            showKeyboardChords={dropdown.find(item => item?.name == 'Keyboard Chord')}
            droppableId='droppable1'
            setEditList={setEditList}
          />
        </DndProvider>

        <CutPasteModal
          isOpen={cutPasteModalVisible}
          setIsOpen={setCutPasteModalVisible}
        />

      </section>
    </div>
  )
}

export default page;
