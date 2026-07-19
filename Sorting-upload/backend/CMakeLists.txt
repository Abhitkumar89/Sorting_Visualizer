cmake_minimum_required(VERSION 3.15)
project(sort_visualizer_backend CXX)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

if(MSVC)
    add_compile_options(/EHsc /utf-8)
endif()

add_executable(server
    src/main.cpp
    src/algorithms.cpp
)

target_include_directories(server PRIVATE
    ${CMAKE_CURRENT_SOURCE_DIR}/include
    ${CMAKE_CURRENT_SOURCE_DIR}/third_party
)

find_package(Threads REQUIRED)
target_link_libraries(server PRIVATE Threads::Threads)

if(WIN32)
    target_link_libraries(server PRIVATE ws2_32)
endif()
