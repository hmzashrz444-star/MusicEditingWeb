import React, { useEffect, useState } from 'react';
import SearchField from './SearchField';
import KeyboardChords from './KeyboardChords';
import { FaArrowLeft } from 'react-icons/fa';
import { musicData } from '@/helpers/constants';
import AudioList from './AudioList';

const SearchCategory = ({ search, setSearch, showKeyboardChords, droppableId,setEditList }) => {
  const [animationClass, setAnimationClass] = useState('');
  const [categories] = useState([
    { id: 1, name: 'Rock', description: 'Classic and modern rock hits' },
    { id: 2, name: 'Pop', description: 'Top pop songs and chart-toppers' },
    { id: 3, name: 'Jazz', description: 'Smooth and relaxing jazz tunes' },
    { id: 4, name: 'Classical', description: 'Timeless classical music' },
    { id: 5, name: 'Hip-Hop', description: 'Latest and greatest hip-hop tracks' },
  ]);
  const [filteredCategories, setFilteredCategories] = useState(categories);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [musicList, setMusicList] = useState([]);
  const [filteredMusicList, setFilteredMusicList] = useState([]);
  const [invisibleKeyboard, setInvisibleKeyboard] = useState(false)


  useEffect(() => {
    if (showKeyboardChords) {
      setAnimationClass('zoom-in');
      setInvisibleKeyboard(true)
    } else {
      setAnimationClass('zoom-out');
    }
  }, [showKeyboardChords]);

  useEffect(() => {

    if (selectedCategory) {
      const music = musicData[selectedCategory.id];
      setMusicList(music);
      setFilteredMusicList(music);
    }
  }, [selectedCategory]);

  useEffect(() => {
    if (selectedCategory) {
      setFilteredMusicList(
        musicList.filter(music =>
          music.title.toLowerCase().includes(search.toLowerCase())
        )
      );
    } else {
      setFilteredCategories(
        categories.filter(category =>
          category.name.toLowerCase().includes(search.toLowerCase())
        )
      );
    }
  }, [search, categories, musicList, selectedCategory]);
  // h-[calc(100vh-80px)]
  return (
    <div className='h-screen bg-gradient-to-b from-gradientBlue to-gradientPurple w-[25.5%]'>
      <div className='mx-4 mt-5'>
        <KeyboardChords invisibleKeyboard={invisibleKeyboard} animateClass={animationClass} showKeyboardChords={showKeyboardChords} setEditList={setEditList} />
        <div className={`music-listed ${showKeyboardChords ? 'music-listed-hidden' : 'music-listed-visible'}`}>
          {selectedCategory ? (
            <>
              <div className='flex items-center pb-2'>
                <FaArrowLeft
                  className='cursor-pointer mr-2 text-[12px]'
                  onClick={() => {
                    setSelectedCategory(null);
                    setSearch('');
                  }}
                />
                <p className={`font-semibold text-base leading-[19.36px]`}>
                  {selectedCategory.name} Music
                </p>
              </div>
              <SearchField search={search} setSearch={(txt) => { setSearch(txt) }} />
              <div
                className={`${showKeyboardChords ? 'max-h-[73.9vh] ' : 'max-h-[90vh]'} transition-all duration-[600ms] mt-2 overflow-scroll scrollbar-hide`}
              >
                {filteredMusicList.map((music, index) => {
                  return (
                    <AudioList key={index} music={music}/>
                  )
                })}
              </div>

            </>
          ) : (
            <>
              <p className={`font-semibold text-base leading-[19.36px] pb-2`}>
                Music Listed
              </p>
              <SearchField search={search} setSearch={(txt) => { setSearch(txt) }} />
              <div className={` ${showKeyboardChords ? 'max-h-[73.8vh]' : 'max-h-[90vh]'} mt-3 overflow-scroll scrollbar-hide`}>
                <div className='w-full flex flex-wrap items-center justify-between gap-y-5 pt-1 px-0.5 pb-5'>
                  {filteredCategories.map((category, index) => (
                    <div
                      key={index}
                      className={`w-[47.5%] h-[152px] relative cursor-pointer`}
                      onClick={() => setSelectedCategory(category)}
                    >
                      <div className='w-full h-full rounded-[10px] overflow-hidden z-10 bg-[url("../assets/icons/categorylistbg.svg")] bg-no-repeat bg-cover relative'>
                        <div className='absolute bottom-3 left-2'>
                          <h1 className='font-semibold text-[18px] leading-[21.78px]'>
                            {category.name}
                          </h1>
                          <p className='font-normal text-[14px] leading-[16.94px]'>
                            {category.description}
                          </p>
                        </div>
                      </div>
                      <div className="absolute -inset-[1px] bg-gradient-to-br from-gradientBlue0 via-gradientIndigo50 to-gradientPurple100 rounded-[10px]"></div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchCategory;
