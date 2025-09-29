// components/MultiTrackMixer.js
'use client';
import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import Script from 'next/script';
import Image from 'next/image';
import { svgImages } from '@/assets/utils/utils';
import { useDrop } from 'react-dnd';
import * as Tone from 'tone';
import { generateCompressorSettings } from '@/helpers/constants';
import { useDispatch, useSelector } from 'react-redux';
import { setMultiTrackCurrentTime } from '@/redux/Slice';

const MultiTrackMixer = forwardRef(({ sideBar, setSideBar, copyAudio, showKeyboardChords, startPositionTrack, setStartPositionTrack, musicBtn, selectedTrackIndex, setSelectedTrackIndex, loader, setLoader, editList, setEditList, zoom }, ref) => {
  const { multiTrackCurrentTime } = useSelector(state => state.user)
  const dispatch = useDispatch()
  const dropRef = useRef(null)
  const [dropItem, setDropItem] = useState(null)
  const [dropIndex, setDropIndex] = useState(null)
  const [multitrack, setMultitrack] = useState(null);
  const [eyeTrack, setEyeTrack] = useState(null)
  const tonePlayersRef = useRef({});
  const gainRef = useRef({});
  const reverbRef = useRef({});
  const delayRef = useRef({});
  const eqRef = useRef({});
  const compressorRef = useRef({});
  const distortionRef = useRef({});
  const pitchRef = useRef({});
  const pannerRef = useRef({});
  const flangerRef = useRef({});
  const chorusRef = useRef({});
  const fileInputRef = useRef(null);
  const [uploadAudioIndex, setUploadAudioIndex] = useState(null)
  const [lastPlayStartTime, setLastPlayStartTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false)
  const [scaleFactor, setScaleFactor] = useState(null)
  const [{ isOver, canDrop }, drop] = useDrop(() => ({
    accept: 'music',
    drop: (item, monitor) => {
      const dropIndex = Math.floor(
        (monitor.getClientOffset().y - dropRef.current.getBoundingClientRect().top) /
        (dropRef.current.clientHeight / (editList?.length || 3))
      );
      setDropIndex(dropIndex)
      setDropItem(item)
      setLoader(true)
    },
    collect: (monitor) => ({
      isOver: !!monitor.isOver(),
      canDrop: !!monitor.canDrop(),
    }),
  }));
  const [viewTracks, setViewTracks] = useState(false)

  function getElementsByIds(ids) {
    return ids.map(id => document.getElementById(id).getBoundingClientRect().y);
  }

  useImperativeHandle(ref, () => {
    return { trackDuration: multitrack?.durations, currentTime: multitrack?.getCurrentTime() }
  });

  const handleVolumeMute = (index) => {
    if (editList?.[index]?.audioUrl) {
      const updatedSideBar = [...sideBar]
      updatedSideBar[0].dropdownItem[4].value[index] = updatedSideBar[0].dropdownItem[4].value[index] > 0 ? 0 : 1
      setSideBar(updatedSideBar)
    }
  }

  const handleDeleteAudio = (index) => {
    const updatedList = [...editList]
    const updatedSideBar = [...sideBar]
    updateSpecificIndexInValues(index)
    updatedList[index].audioUrl = ''
    setEditList(updatedList)
    setSelectedTrackIndex(null)
  }

  const updateSpecificIndexInValues = (index) => {
    const updatedSidebarData = sideBar.map(item => {
      if (!item.dropdownItem) return item;
      const updatedDropdownItems = item.dropdownItem.map(dropdownItem => {
        if (Array.isArray(dropdownItem.value) && dropdownItem.value.length > index) {
          const updatedValueArray = [...dropdownItem.value];
          updatedValueArray[index] = dropdownItem.defaultValue;
          return { ...dropdownItem, value: updatedValueArray };
        }
        return dropdownItem;
      });
      return { ...item, dropdownItem: updatedDropdownItems };
    });

    setSideBar(updatedSidebarData);
  };

  const handleUndoChord = () => {
    if (editList?.length > 3) {
      const undoEditList = [...editList]
      undoEditList.pop()
      setEditList(undoEditList)
    }
  }

  const handlePlay = () => {
    if (!isPlaying) {
      setIsPlaying(true)
      const currentTime = multitrack?.getCurrentTime() || 0;
      if (currentTime >= multitrack?.maxDuration) {
        Object.values(tonePlayersRef.current).forEach(player => player && player.start());
        multitrack.seekTo(0);
        multitrack.play();
        return
      }
      if (lastPlayStartTime > 0 && currentTime == lastPlayStartTime) {
        Object.values(tonePlayersRef.current).forEach((player, index) => {
          if (editList?.[index]?.startPosition <= currentTime) {
            player && player.stop();
            player && player.start(0, lastPlayStartTime - editList?.[index].startPosition); // Resume from where it was paused
          }
        });
      } else {
        Object.values(tonePlayersRef.current).forEach((player, index) => {
          if (editList?.[index]?.startPosition <= currentTime) {
            player && player.stop();
            player && player.start(0, currentTime);
          }
        });
      }
      setLastPlayStartTime(currentTime);
      if (multitrack) {
        multitrack.play();
      }
    }

  };

  const handleStop = () => {
    const currentTime = multitrack?.getCurrentTime() || 0;
    setIsPlaying(false)
    Object.values(tonePlayersRef.current).forEach(player => {
      if (player && player.state === 'started') {
        player.stop();
      }
    });

    if (multitrack) {
      multitrack.pause();
    }
    setLastPlayStartTime(currentTime);
  };

  const handleForward = () => {
    if (multitrack && multitrack.tracks.length > 0) {
      const trackDuration = multitrack?.maxDuration; // Get the duration of the first track
      const newTime = Math.min(multitrack.getCurrentTime() + 30, trackDuration);
      multitrack.seekTo(newTime / trackDuration);
      setLastPlayStartTime(newTime)
      Object.values(tonePlayersRef.current).forEach((player, index) => {
        if (player?.state == 'started') {
          player && player.stop(); // Start the Tone.js player from the new time
        }
      });
    }
  };

  const handleBackward = () => {
    if (multitrack && multitrack.tracks.length > 0) {
      const trackDuration = multitrack?.maxDuration; // Get the maximum duration of all tracks
      const newTime = Math.max(multitrack.getCurrentTime() - 30, 0);
      multitrack.seekTo(newTime / trackDuration);
      setLastPlayStartTime(newTime)
      Object.values(tonePlayersRef.current).forEach((player, index) => {
        if (player?.state == 'started') {
          player && player.stop(); // Start the Tone.js player from the new time only if it was playing
        }
      });
    }
  };

  const handleClick = (id) => {
    id == 'play' ? handlePlay() : id == 'stop' ? handleStop() : id == 'forward' ? handleForward() : handleBackward()
  }

  const handleAudioUploadChange = (event) => {
    const file = event?.target?.files[0]
    if (file) {
      setLoader(true)
      const uploadAudioUrl = URL.createObjectURL(file)
      if (uploadAudioUrl) {
        const updatedAudioList = [...editList]
        updatedAudioList[uploadAudioIndex].audioUrl = uploadAudioUrl
        setEditList(updatedAudioList)
        setSelectedTrackIndex(uploadAudioIndex)
      }
    }
  }

  const totalAudioTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);

    // Pad with zeroes if needed
    const formattedHrs = hrs.toString().padStart(2, '0');
    const formattedMins = mins.toString().padStart(2, '0');
    const formattedSecs = secs.toString().padStart(2, '0');

    return `${formattedHrs}:${formattedMins}:${formattedSecs}`;
  }

  useEffect(() => {
    if (editList) {
      let multiTrackInstance;
      setIsPlaying(false)
      const initializeMultitrack = () => {
        multiTrackInstance = Multitrack.create(
          editList.filter((_, index) => index <= 2).map((track, index) => ({
            id: index + 1,
            draggable: track.audioUrl ? true : false,
            startPosition: track.audioUrl ? track?.startPosition : 0,
            url: track.audioUrl,
            volume: 0,
            options: {
              waveColor: '#746ae3',
              progressColor: '#853198',
            },
            // markers: (editList?.[0]?.audioUrl ? index == 0 : editList?.[1]?.audioUrl ? index == 1 : index == 2) && editList?.filter((item) => !item?.id)?.map((item, index) => {
            //   return {
            //     time: item?.startPosition,
            //     label: `C${index + 1}`,
            //     color: '#2d2d',
            //   }
            // })
          })),
          {
            container: document.querySelector('#container'), // required!
            minPxPerSec: zoom, // zoom level
            rightButtonDrag: false, // set to true to drag with right mouse button
            cursorWidth: 2,
            cursorColor: '#3220E5',
            trackBackground: '#362950',
            trackBorderColor: '#C9C9C9',
            dragBounds: true,
          },
        );

        setMultitrack(multiTrackInstance);
        setViewTracks(true);
        // setLoader(false);

        // Initialize Tone.js players
        const players = {};
        const gains = {};
        const reverbs = {};
        const delays = {};
        const eqs = {};
        const compressors = {};
        const distortions = {};
        const pitches = {};
        const panners = {};
        const flangers = {};
        const choruses = {};
        editList.forEach((track, index) => {
          if (track?.audioUrl) {
            const gainNode = new Tone.Gain(track?.gain ?? 0).toDestination();
            const reverb = new Tone.Reverb({
              decay: track.reverb ? 20 : 1,
              preDelay: track.reverb ? 1 : 0,
              wet: track.reverb ? 1 : 0,
            }).toDestination();

            const delay = new Tone.Delay({
              delayTime: track.delay ? 0.7 : 0,
              wet: track.delay ? 0.2 : 0,
            }).toDestination();

            const EQ = new Tone.EQ3(track.bass || 0, 0, 0).toDestination();

            const compressorSettings = generateCompressorSettings(track?.compress || 0);
            const compressor = new Tone.Compressor(compressorSettings).toDestination();

            const distortion = new Tone.Distortion(track?.distortion || 0).toDestination();

            const pitchShift = new Tone.PitchShift(track?.pitch || 0).toDestination();

            const panner = new Tone.Panner(track?.balance || 0).toDestination();

            const flanger = new Tone.Phaser({
              frequency: 0.5,
              octaves: 3,
              stages: 10,
              depth: 0.5,
              feedback: 0.5,
              wet: 0.5
            }).toDestination();

            const chorus = new Tone.Chorus({
              frequency: 1.5,
              delayTime: 2.5,
              depth: 0,
              wet: 0
            }).toDestination();

            const player = new Tone.Player({
              url: track.audioUrl,
              volume: Tone.gainToDb(track?.volume ?? 0)
            }).connect(gainNode).connect(reverb).connect(delay).connect(EQ).connect(distortion).connect(pitchShift).connect(compressor).connect(panner).connect(flanger).connect(chorus).toDestination();

            players[`track_${index}`] = player;
            gains[`track_${index}`] = gainNode;
            reverbs[`track_${index}`] = reverb;
            delays[`track_${index}`] = delay;
            eqs[`track_${index}`] = EQ;
            compressors[`track_${index}`] = compressor;
            distortions[`track_${index}`] = distortion;
            pitches[`track_${index}`] = pitchShift;
            panners[`track_${index}`] = panner;
            flangers[`track_${index}`] = flanger;
            choruses[`track_${index}`] = chorus;
          } else {
            players[`track_${index}`] = null;
          }
        });

        tonePlayersRef.current = players;
        gainRef.current = gains;
        reverbRef.current = reverbs;
        delayRef.current = delays;
        eqRef.current = eqs;
        compressorRef.current = compressors;
        distortionRef.current = distortions;
        pitchRef.current = pitches;
        pannerRef.current = panners;
        flangerRef.current = flangers;
        chorusRef.current = choruses;

        // Events
        multiTrackInstance.on('start-position-change', ({ id, startPosition }) => {
          console.log(`Track ${id} start position updated to ${startPosition}`);
          const updatedPosition = [...startPositionTrack]
          updatedPosition[id - 1] = startPosition
          setStartPositionTrack(updatedPosition)
        });

        // Cleanup on unmount
        window.onbeforeunload = () => {
          multiTrackInstance.destroy();
          Object.values(players).forEach(player => player && player.dispose());
          Object.values(gains).forEach(gain => gain && gain.dispose());
          Object.values(reverbs).forEach(reverb => reverb.dispose());
          Object.values(delays).forEach(delay => delay.dispose());
          Object.values(eqs).forEach(eq => eq.dispose());
          Object.values(compressors).forEach(compressor => compressor.dispose());
          Object.values(distortions).forEach(distortion => distortion.dispose());
          Object.values(pitches).forEach(pitchShift => pitchShift.dispose());
          Object.values(panners).forEach(panner => panner.dispose());
          Object.values(flangers).forEach(flanger => flanger.dispose());
          Object.values(choruses).forEach(chorus => chorus.dispose());
        };
      };

      // Ensure the script has loaded and the DOM is ready
      if (typeof window !== 'undefined') {
        if (window.Multitrack) {
          initializeMultitrack();
        } else {
          window.addEventListener('MultitrackLoaded', initializeMultitrack);
        }
      }

      return () => {
        if (multiTrackInstance) {
          multiTrackInstance.destroy();
        }
        Object.values(tonePlayersRef.current).forEach(player => player && player.dispose());
        Object.values(gainRef.current).forEach(gain => gain && gain.dispose());
        Object.values(reverbRef.current).forEach(reverb => reverb.dispose());
        Object.values(delayRef.current).forEach(delay => delay.dispose());
        Object.values(eqRef.current).forEach(eq => eq.dispose());
        Object.values(compressorRef.current).forEach(compressor => compressor.dispose());
        Object.values(distortionRef.current).forEach(distortion => distortion.dispose());
        Object.values(pitchRef.current).forEach(pitchShift => pitchShift.dispose());
        Object.values(pannerRef.current).forEach(panner => panner.dispose());
        Object.values(flangerRef.current).forEach(flanger => flanger.dispose());
        Object.values(chorusRef.current).forEach(chorus => chorus.dispose());
      };
    }

  }, [editList?.[0]?.audioUrl, editList?.[1]?.audioUrl, editList?.[2]?.audioUrl, zoom, showKeyboardChords]);

  useEffect(() => {
    const player = tonePlayersRef.current[`track_${selectedTrackIndex}`];
    if (player) {
      player.volume.value = Tone.gainToDb(editList?.[selectedTrackIndex]?.volume) || 1;
    }
  }, [editList?.[selectedTrackIndex]?.volume]);

  useEffect(() => {
    const gainNode = gainRef.current[`track_${selectedTrackIndex}`];
    if (gainNode) {
      gainNode.gain.value = Tone.gainToDb(Math.max(editList?.[selectedTrackIndex]?.gain ?? 1, 0.0001));
    }
  }, [editList?.[selectedTrackIndex]?.gain]);

  useEffect(() => {
    const player = tonePlayersRef.current[`track_${selectedTrackIndex}`];
    if (player) {
      player.playbackRate = editList?.[selectedTrackIndex]?.playbackRate;
    }
  }, [editList?.[selectedTrackIndex]?.playbackRate]);

  useEffect(() => {
    const reverb = reverbRef.current[`track_${selectedTrackIndex}`];
    if (reverb) {
      reverb.decay = editList?.[selectedTrackIndex]?.reverb ? 20 : 1;
      reverb.preDelay = editList?.[selectedTrackIndex]?.reverb ? 1 : 0;
      reverb.wet.value = editList?.[selectedTrackIndex]?.reverb ? 1 : 0;
    }
  }, [editList?.[selectedTrackIndex]?.reverb]);

  useEffect(() => {
    const delay = delayRef.current[`track_${selectedTrackIndex}`];
    if (delay) {
      delay.delayTime.value = editList?.[selectedTrackIndex]?.delay ? 1 : 0;
      delay.wet = editList?.[selectedTrackIndex]?.delay ? 0.5 : 0;
    }
  }, [editList?.[selectedTrackIndex]?.delay]);

  useEffect(() => {
    const equalization = eqRef.current[`track_${selectedTrackIndex}`];
    if (equalization) {
      equalization.low.value = editList?.[selectedTrackIndex]?.equalization ? 0 : 0;
      equalization.mid.value = editList?.[selectedTrackIndex]?.equalization ? 5 : 0;
      equalization.high.value = editList?.[selectedTrackIndex]?.equalization ? 0 : 0;
    }
  }, [editList?.[selectedTrackIndex]?.equalization]);

  useEffect(() => {
    const bass = eqRef.current[`track_${selectedTrackIndex}`];
    if (bass) {
      bass.mid.value = editList?.[selectedTrackIndex]?.bass;
    }
  }, [editList?.[selectedTrackIndex]?.bass]);

  useEffect(() => {
    const compressor = compressorRef.current[`track_${selectedTrackIndex}`];
    if (compressor) {
      const newCompressorSettings = generateCompressorSettings(editList?.[selectedTrackIndex]?.compress);
      compressor.threshold.value = newCompressorSettings?.threshold;
      compressor.knee.value = newCompressorSettings?.knee;
      compressor.ratio.value = newCompressorSettings?.ratio;
      compressor.attack.value = newCompressorSettings?.attack;
      compressor.release.value = newCompressorSettings?.release;
    }
  }, [editList?.[selectedTrackIndex]?.compress]);

  useEffect(() => {
    const distortion = distortionRef.current[`track_${selectedTrackIndex}`];
    if (distortion) {
      distortion.distortion = editList?.[selectedTrackIndex]?.distortion;
    }
  }, [editList?.[selectedTrackIndex]?.distortion]);

  useEffect(() => {
    const pitchShift = pitchRef.current[`track_${selectedTrackIndex}`];
    if (pitchShift) {
      pitchShift.pitch = editList?.[selectedTrackIndex]?.pitch || 0; // Update pitch shift value
    }
  }, [editList?.[selectedTrackIndex]?.pitch]);

  useEffect(() => {
    const balance = pannerRef.current[`track_${selectedTrackIndex}`];
    if (balance) {
      balance.pan.value = editList?.[selectedTrackIndex]?.balance;
    }
  }, [editList?.[selectedTrackIndex]?.balance]);

  useEffect(() => {
    const flanger = flangerRef.current[`track_${selectedTrackIndex}`];
    if (flanger && editList?.[selectedTrackIndex]?.flanger != undefined) {
      flanger.frequency.value = 2.5;
      flanger.depth = 1.0;
      flanger.feedback = 0.95
      flanger.wet.value = 1.0;
      flanger.octaves = 8;
      flanger.stages = 20;
    }
  }, [editList?.[selectedTrackIndex]?.flanger]);

  useEffect(() => {
    const chorus = chorusRef.current[`track_${selectedTrackIndex}`];
    if (chorus && editList?.[selectedTrackIndex]?.chorus != undefined) {
      chorus.frequency.value = 1.5;
      chorus.delayTime = 3.5;
      chorus.depth = 0.7;
      chorus.wet.value = 0.5;
    }
  }, [editList?.[selectedTrackIndex]?.chorus]);

  useEffect(() => {
    if (dropIndex != null) {
      const updatedList = [...editList]
      updatedList[dropIndex]['audioUrl'] = dropItem?.music?.title
      setSelectedTrackIndex(dropIndex)
      setEditList(updatedList)
    }
  }, [dropIndex, dropItem])

  useEffect(() => {
    if (loader) {
      setTimeout(() => {
        setLoader(false)
      }, 1500);
    }
  }, [loader])

  useEffect(() => {
    if ((multitrack && editList?.[selectedTrackIndex]?.audioUrl && isPlaying) || showKeyboardChords) {
      const interval = setInterval(() => {
        const multiTrackCursorPosition = multitrack.getCurrentTime()
        if (showKeyboardChords) {
          dispatch(setMultiTrackCurrentTime(multiTrackCursorPosition))
        }
        setLastPlayStartTime(multiTrackCursorPosition)
        if (isPlaying) {
          Object.values(tonePlayersRef.current).forEach((player, index) => {
            if (multiTrackCursorPosition >= multitrack?.maxDuration) {
              player && player.stop();
              setIsPlaying(false)
              return
            }
            if (editList?.[index].startPosition <= multiTrackCursorPosition) {
              player && player.start(0, multiTrackCursorPosition - editList?.[index].startPosition); // Resume from where it was paused
            } else {
              player && player.stop();
            }
          });
        }
      }, 100);
      return () => {
        clearInterval(interval);
      }
    }
  }, [multitrack, isPlaying, showKeyboardChords])

  useEffect(() => {
    if (!isPlaying) {
      multitrack && multitrack?.pause()
    }
  }, [isPlaying])

  useEffect(() => {
    if (multitrack?.maxDuration) {
      const containerWidth = document.getElementById('container')?.offsetWidth;
      const totalDuration = multitrack?.maxDuration;
      const scaleFactor = containerWidth / (totalDuration || 1);
      const zoomFactor = 1 + ((zoom) / 300);
      const adjustedScaleFactor = scaleFactor * zoomFactor;
      setScaleFactor(adjustedScaleFactor)
    }
  }, [multitrack?.maxDuration, zoom])

  return (
    <div>
      <Script
        src="https://unpkg.com/wavesurfer-multitrack/dist/multitrack.min.js"
        onLoad={() => {
          window.dispatchEvent(new Event('MultitrackLoaded'));
        }}
      />

      <div className='flex items-center justify-between mx-8 px-1.5 mt-5'>
        <div className='flex gap-3 items-center'>
          <div className='flex gap-1.5 items-center'>
            {
              musicBtn?.map((btn, index) => {
                return (
                  <Image onClick={() => handleClick(btn.id)} className='cursor-pointer' id={btn.id} key={index} alt='icon' height={18} width={18} src={btn?.icon} />
                )
              })
            }
          </div>
          {/* <Image alt='icon' height={14} width={16} src={svgImages.loopNewIcon} /> */}
        </div>
        <div className='flex gap-8'>
          {multitrack?.maxDuration >= 0 && <div className="relative rounded-xl " >
            <div className="z-10 rounded-xl relative bg-gradient-to-r from-gradientBlue70 to-gradientPurple100 ">
              <p className='px-3 text-[13px] font-normal leading-[15.73px]'>
                {totalAudioTime(multitrack?.maxDuration)}
              </p>
            </div>
            <div className="absolute -inset-[1px] bg-gradient-to-r from-gradientBlue0 via-gradientIndigoe2 to-gradientPurple100 rounded-xl"></div>
          </div>}
          <Image alt='headphoneicon' height={15} width={15} src={svgImages.headphoneIcon} />
        </div>
      </div>

      <div className={`w-full mt-3 h-6 ${editList?.filter((item) => !item?.id)?.length > 0 ? 'flex' : 'invisible'} `} >
        <div className='w-[15%] flex item-center justify-center' >
          <Image alt='undoIcon' onClick={() => handleUndoChord()} src={svgImages.undoIcon} className='w-3.5 cursor-pointer' />
        </div>
        {zoom == 0 && <div className='relative flex items-center w-full gap-32 pointer-events-auto overflow-scroll scrollbar-hide '>
          {editList?.filter((item) => !item?.id)?.map((item, index) => {
            const leftPosition = `${item?.startPosition * scaleFactor}px`
            return <div id='item' key={index} className='absolute' style={{ left: leftPosition }}>
              C{index + 1}
            </div>
          })}
        </div>}
      </div>

      <div className={`mt-0 flex scrollbar-hide overflow-hidden ${viewTracks ? 'visible' : 'invisible'}`}>

        <div className='flex flex-col justify-between items-center w-[15%] h-[387px]'>

          {
            editList?.map((item, index) => {
              return (
                index <= 2 && <div key={index} className={`flex flex-wrap items-center justify-around border-appGreyC9 mr-0 w-full h-full ${index == 0 ? 'border-b-[3px] pb-[4px]' : index == 1 ? 'border-b-[4px] pb-[3px]' : 'border-b-[2px] '}`}>
                  <Image onClick={() => { fileInputRef.current.click(); setUploadAudioIndex(index) }} alt='icon' height={12} width={12} src={svgImages.uploadAudioIcon} className='cursor-pointer' />
                  <input
                    type="file"
                    accept='.mp3, .wav'
                    ref={fileInputRef}
                    style={{ display: 'none' }}
                    onChange={(event) => handleAudioUploadChange(event)}
                  />
                  <Image onClick={() => { if (item?.audioUrl != '') { handleDeleteAudio(index) } }} alt='icon' height={12} width={12} src={item?.audioUrl ? svgImages.deleteIcon : svgImages.grayDeleteIcon} className={`${item?.audioUrl ? 'cursor-pointer' : ''}`} />
                  <Image onClick={() => { if (item?.audioUrl != '') { setEyeTrack(eyeTrack == index ? null : index); setSelectedTrackIndex(null) } }} alt='icon' height={12} width={12} src={item?.audioUrl ? (eyeTrack == index ? svgImages.eyeHideIcon : svgImages.eyeIcon) : svgImages.grayEyeIcon} className={`${item?.audioUrl ? 'cursor-pointer' : ''}`} />
                  <Image onClick={() => handleVolumeMute(index)} alt='icon' height={12} width={12} src={item?.audioUrl ? ((item?.volume == 0) ? svgImages.volumeMute : svgImages.volumeIcon) : svgImages.grayVolumeIcon} className={`${item?.audioUrl ? 'cursor-pointer' : ''}`} />
                  <Image onClick={() => { if ((item?.audioUrl != '' || copyAudio != null) && eyeTrack != index) { setSelectedTrackIndex(index) } }} alt='icon' height={12} width={12} src={(item?.audioUrl || copyAudio) ? (selectedTrackIndex == index ? svgImages.editIcon : svgImages.editPencilIcon) : svgImages.grayEditPencilIcon} className={`${(item?.audioUrl || copyAudio) ? 'cursor-pointer' : ''}`} />
                </div>
              )
            })
          }

        </div>

        <div className='relative w-full h-[425px] overflow-scroll scrollbar-hide' >
          <div id="container" style={{ background: '#362950', color: '#fff' }} />

          <div className={`absolute top-0 w-full h-[97%] ${(canDrop || isPlaying) ? 'pointer-events-auto ' : 'pointer-events-none'}`}>
            <div ref={drop} className={`h-[94.8%] w-full flex flex-col items-center ${canDrop && 'bg-purple-950 bg-opacity-50'}`}>
              <div ref={dropRef} className='h-full w-full'>
                {
                  editList?.map((item, index) => {
                    return (
                      index <= 2 && <div key={index} id={index} className={`border-b-2 flex items-center justify-center border-appGreyC9 h-[33%] w-full ${selectedTrackIndex == index && `bg-purple-950 bg-opacity-40`} ${eyeTrack == index && 'bg-[#54485a] pointer-events-none bg-opacity-60'}`} >
                        {/* <div className="w-16 h-8 border-4 border-t-4 border-[#300e3b] border-t-transparent border-solid rounded-full animate-spin"></div> */}
                        {false && <div className="flex space-x-2">
                          <div className="wave-bar w-2 h-6 bg-gradient-to-t from-gradientPurple3b to-transparent animate-wave"></div>
                          <div className="wave-bar w-2 h-6 bg-gradient-to-t from-gradientPurple to-transparent animate-wave animation-delay-200"></div>
                          <div className="wave-bar w-2 h-6 bg-gradient-to-t from-gradientBlue13 to-transparent animate-wave animation-delay-400"></div>
                          <div className="wave-bar w-2 h-6 bg-gradient-to-t from-gradientBlue to-transparent animate-wave animation-delay-600"></div>
                        </div>}
                        <p className={`${canDrop ? 'visible' : 'hidden'}`}>Drop Here</p>
                      </div>
                    )
                  })
                }
              </div>
            </div>
          </div>


        </div>

      </div>


    </div>
  );
});

export default MultiTrackMixer;
