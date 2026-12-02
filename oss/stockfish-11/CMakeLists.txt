cmake_minimum_required(VERSION 3.22.1)
project(stockfish LANGUAGES CXX)

set(CMAKE_CXX_STANDARD 11)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

set(STOCKFISH_SOURCES
    src/benchmark.cpp
    src/bitbase.cpp
    src/bitboard.cpp
    src/endgame.cpp
    src/evaluate.cpp
    src/main.cpp
    src/material.cpp
    src/misc.cpp
    src/movegen.cpp
    src/movepick.cpp
    src/pawns.cpp
    src/position.cpp
    src/psqt.cpp
    src/search.cpp
    src/thread.cpp
    src/timeman.cpp
    src/tt.cpp
    src/uci.cpp
    src/ucioption.cpp
    src/syzygy/tbprobe.cpp
)

add_executable(stockfish ${STOCKFISH_SOURCES})

target_compile_options(stockfish PRIVATE
    -Wall
    -Wcast-qual
    -fno-exceptions
    -fPIE
    -O3
    -DNDEBUG
)

if(CMAKE_SIZEOF_VOID_P EQUAL 8)
    target_compile_definitions(stockfish PRIVATE IS_64BIT)
endif()

if(ANDROID_ABI STREQUAL "arm64-v8a" OR ANDROID_ABI STREQUAL "x86_64")
    target_compile_definitions(stockfish PRIVATE IS_64BIT)
endif()

if(ANDROID_ABI STREQUAL "armeabi-v7a")
    target_link_libraries(stockfish PRIVATE atomic)
endif()

set_target_properties(stockfish PROPERTIES
    OUTPUT_NAME "stockfish"
    PREFIX "lib"
    SUFFIX ".so"
)
