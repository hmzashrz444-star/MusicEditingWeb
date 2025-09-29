// components/MultiTrackMixer.js
'use client';
import { useEffect, useRef, useState } from 'react';
import Script from 'next/script';
import Image from 'next/image';
import { svgImages } from '@/assets/utils/utils';
import { useDrop } from 'react-dnd';
import * as Tone from 'tone';
import { generateCompressorSettings } from '@/helpers/constants';

const MultiTrackMixer = ({ startPositionTrack, setStartPositionTrack, musicBtn, selectedTrackIndex, setSelectedTrackIndex, loader, setLoader, editList, setEditList, zoom }) => {
  const dropRef = useRef(null)
  const [dropItem, setDropItem] = useState(null)
  const [dropIndex, setDropIndex] = useState(null)
  const [multitrack, setMultitrack] = useState(null);
  const tonePlayersRef = useRef({});
  const reverbRef = useRef({});
  const delayRef = useRef({});
  const eqRef = useRef({});
  const compressorRef = useRef({});
  const distortionRef = useRef({});
  const pitchRef = useRef({});
  const pannerRef = useRef({});
  var multitrackInstance;
  const [lastPlayStartTime, setLastPlayStartTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false)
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
          player && player.stop();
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
          player && player.stop();
        }
      });
    }
  };

  const handleClick = (id) => {
    id == 'play' ? handlePlay() : id == 'stop' ? handleStop() : id == 'forward' ? handleForward() : handleBackward()
  }

  useEffect(() => {
    if (editList) {
      setIsPlaying(false)
      const initializeMultitrack = () => {
        multitrackInstance = Multitrack.create(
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
            markers: index == 0 && editList?.filter((item) => !item?.id)?.map((item, index) => {
              return {
                time: item?.startPosition,
                label: `C${index + 1}`,
                // color: '#2d2d2d',

              }
            })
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
        console.log("GET ====", document.getElementById('container'))
        setMultitrack(multitrackInstance);
        setViewTracks(true);
        // setLoader(false);
        // Initialize Tone.js players
        const players = {};
        const reverbs = {};
        const delays = {};
        const eqs = {};
        const compressors = {};
        const distortions = {};
        const pitches = {};
        const panners = {};
        editList.forEach((track, index) => {
          if (track?.audioUrl && !track?.noEffect) {
            const reverb = new Tone.Reverb({
              decay: track.reverb ? 20 : 1,
              preDelay: track.reverb ? 1 : 0,
              wet: track.reverb ? 1 : 0,
            }).toDestination();

            const delay = new Tone.Delay({
              delayTime: track.delay ? 0.7 : 0,
              wet: track.delay ? 0.2 : 0,
            }).toDestination();

            const EQ = new Tone.EQ3(track.bass, 0, 0).toDestination();

            const compressorSettings = generateCompressorSettings(track?.compress);
            const compressor = new Tone.Compressor(compressorSettings).toDestination();

            const distortion = new Tone.Distortion(track?.distortion).toDestination();

            const pitchShift = new Tone.PitchShift(track?.pitch).toDestination();

            const panner = new Tone.Panner(track?.balance);

            const player = new Tone.Player({
              url: track.audioUrl,
            }).connect(reverb).connect(delay).connect(EQ).connect(distortion).connect(pitchShift).connect(compressor).connect(panner).toDestination();

            players[`track_${index}`] = player;
            reverbs[`track_${index}`] = reverb;
            delays[`track_${index}`] = delay;
            eqs[`track_${index}`] = EQ;
            compressors[`track_${index}`] = compressor;
            distortions[`track_${index}`] = distortion;
            pitches[`track_${index}`] = pitchShift;
            panners[`track_${index}`] = panner;
          } else {
            players[`track_${index}`] = null;
          }
        });

        tonePlayersRef.current = players;
        reverbRef.current = reverbs;
        delayRef.current = delays;
        eqRef.current = eqs;
        compressorRef.current = compressors;
        distortionRef.current = distortions;
        pitchRef.current = pitches;
        pannerRef.current = panners;

        // Events
        multitrackInstance.on('start-position-change', ({ id, startPosition }) => {
          console.log(`Track ${id} start position updated to ${startPosition}`);
          const updatedPosition = [...startPositionTrack]
          updatedPosition[id - 1] = startPosition
          setStartPositionTrack(updatedPosition)
        });

        // Cleanup on unmount
        window.onbeforeunload = () => {
          multitrackInstance.destroy();
          Object.values(players).forEach(player => player && player.dispose());
          Object.values(reverbs).forEach(reverb => reverb.dispose());
          Object.values(delays).forEach(delay => delay.dispose());
          Object.values(eqs).forEach(eq => eq.dispose());
          Object.values(compressors).forEach(compressor => compressor.dispose());
          Object.values(distortions).forEach(distortion => distortion.dispose());
          Object.values(pitches).forEach(pitchShift => pitchShift.dispose());
          Object.values(panners).forEach(panner => panner.dispose());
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
        if (multitrackInstance) {
          multitrackInstance.destroy();
        }
        Object.values(tonePlayersRef.current).forEach(player => player && player.dispose());
        Object.values(reverbRef.current).forEach(reverb => reverb.dispose());
        Object.values(delayRef.current).forEach(delay => delay.dispose());
        Object.values(eqRef.current).forEach(eq => eq.dispose());
        Object.values(compressorRef.current).forEach(compressor => compressor.dispose());
        Object.values(distortionRef.current).forEach(distortion => distortion.dispose());
        Object.values(pitchRef.current).forEach(pitchShift => pitchShift.dispose());
        Object.values(pannerRef.current).forEach(panner => panner.dispose());
      };
    }

  }, [editList?.[0]?.audioUrl, editList?.[1]?.audioUrl, zoom]);

  useEffect(() => {
    const player = tonePlayersRef.current[`track_${selectedTrackIndex}`];
    if (player) {
      player.volume.value = Tone.gainToDb(editList?.[selectedTrackIndex]?.volume) || 1;
    }
  }, [editList?.[selectedTrackIndex]?.volume]);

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
    if (dropIndex != null) {
      const updatedList = [...editList]
      updatedList[dropIndex]['audioUrl'] = dropItem?.music?.title
      setSelectedTrackIndex(dropIndex)
      setEditList(updatedList)
    }
  }, [dropIndex])

  useEffect(() => {
    if (loader) {
      setTimeout(() => {
        setLoader(false)
      }, 1500);
    }
  }, [loader])

  useEffect(() => {
    if (multitrack && editList?.[selectedTrackIndex]?.audioUrl) {
      const interval = setInterval(() => {
        const multiTrackCursorPosition = multitrack.getCurrentTime()
        setLastPlayStartTime(multiTrackCursorPosition)
        if (isPlaying) {
          Object.values(tonePlayersRef.current).forEach((player, index) => {
            if (multiTrackCursorPosition <= multitrack?.maxDuration && editList?.[index].startPosition <= multiTrackCursorPosition) {
              player && player.start(0, multiTrackCursorPosition - editList?.[index].startPosition); // Resume from where it was paused
            } else {
              player && (player.stop(), setIsPlaying(false));
            }
          });
        }
      }, 1000);
      return () => {
        clearInterval(interval);
      }
    }
  }, [multitrack, isPlaying])

  useEffect(() => {
    console.log("DATA ====", multitrackInstance)
  }, )

  // useEffect(() => {
  //   if (editList && multitrackInstance) {

  //     console.log("DATA ======", multitrackInstance)
  //     // console.log(multitrackInstance, 'UP')

  //     // multitrackInstance.tracks[0].markers = editList?.filter((item) => !item?.id)?.map((item, index) => {
  //     //   return {
  //     //     time: item?.startPosition,
  //     //     label: `C${index + 1}`,
  //     //     // color: '#2d2d2d',

  //     //   }
  //     // })
  //   }
  //   // console.log(multitrackInstance, 'DOWN')

  // }, [editList, multitrackInstance])

  return (
    <div>
      <Script
        src="https://unpkg.com/wavesurfer-multitrack/dist/multitrack.min.js"
        onLoad={() => {
          window.dispatchEvent(new Event('MultitrackLoaded'));
        }}
      />

      <div className='flex items-center justify-between mx-8 px-1.5 mt-2.5'>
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
          <Image alt='icon' height={14} width={16} src={svgImages.loopNewIcon} />
        </div>
        <div className='flex gap-8'>
          <div className="relative rounded-xl " >
            <div className="z-10 rounded-xl relative bg-gradient-to-r from-gradientBlue70 to-gradientPurple100 ">
              <p className='px-3 text-[13px] font-normal leading-[15.73px]'>
                00 : 03 : 54
              </p>
            </div>
            <div className="absolute -inset-[1px] bg-gradient-to-r from-gradientBlue0 via-gradientIndigoe2 to-gradientPurple100 rounded-xl"></div>
          </div>
          <Image alt='headphoneicon' height={15} width={15} src={svgImages.headphoneIcon} />
        </div>
      </div>

      <div className={`mt-3 flex scrollbar-hide overflow-hidden ${viewTracks ? 'visible' : 'invisible'}`}>

        <div className='flex flex-col justify-between items-center w-[15%] h-[387px]'>

          {
            editList?.map((item, index) => {
              return (
                index <= 2 && <div key={index} className={`flex flex-wrap items-center justify-center border-appGreyC9 gap-5 mr-0 w-full h-full ${index == 0 ? 'border-b-[3px] pb-[4px]' : index == 1 ? 'border-b-[4px] pb-[3px]' : 'border-b-[2px] '}`}>
                  <Image alt='icon' height={12} width={12} src={svgImages.eyeIcon} className='cursor-pointer' />
                  <Image alt='icon' height={12} width={12} src={svgImages.lockIcon} className='cursor-pointer' />
                  <Image alt='icon' height={12} width={12} src={svgImages.volumeIcon} className='cursor-pointer' />
                  <Image onClick={() => { if (item?.audioUrl != '') { setSelectedTrackIndex(index) } }} alt='icon' height={12} width={12} src={selectedTrackIndex == index ? svgImages.editIcon : svgImages.editPencilIcon} className='cursor-pointer' />
                </div>
              )
            })
          }

        </div>

        <div className='relative w-full overflow-scroll scrollbar-hide' >
          <div id="container" style={{ background: '#362950', color: '#fff' }} />

          <div className={`absolute top-0 w-full h-[97%] ${(canDrop || isPlaying) ? 'pointer-events-auto ' : 'pointer-events-none'}`}>
            <div ref={drop} className={`h-[94.8%] w-full flex flex-col items-center ${canDrop && 'bg-purple-950 bg-opacity-50'}`}>
              <div ref={dropRef} className='h-full w-full'>
                {
                  editList?.map((item, index) => {
                    return (
                      index <= 2 && <div key={index} id={index} className={`border-b-2 flex items-center justify-center border-appGreyC9 h-[33%] w-full ${selectedTrackIndex == index && 'bg-purple-950 bg-opacity-40'} `} >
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
};

export default MultiTrackMixer;
