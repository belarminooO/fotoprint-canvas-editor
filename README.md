<a id="readme-top"></a>

<!-- PROJECT HEADER -->
<div align="center">
  <h3 align="center">FotoPrint</h3>

  <p align="center">
    A small image editor made with the Canvas API and plain JavaScript
    <br />
    <a href="#about-the-project"><strong>Explore the Documentation »</strong></a>
    <br />
    <br />
    <a href="https://github.com/belarminooO/fotoprint-canvas-editor/issues">Report Bug</a>
    ·
    <a href="https://github.com/belarminooO/fotoprint-canvas-editor/issues">Request Feature</a>
  </p>
</div>

<!-- TABLE OF CONTENTS -->
<details>
  <summary>Table of Contents</summary>
  <ol>
    <li>
      <a href="#about-the-project">About The Project</a>
      <ul>
        <li><a href="#built-with">Built With</a></li>
        <li><a href="#features--key-highlights">Features & Key Highlights</a></li>
      </ul>
    </li>
    <li><a href="#architecture">Architecture</a></li>
    <li><a href="#lessons-learned">Lessons Learned</a></li>
    <li>
      <a href="#getting-started">Getting Started</a>
      <ul>
        <li><a href="#prerequisites">Prerequisites</a></li>
        <li><a href="#installation--running-locally">Installation & Running Locally</a></li>
      </ul>
    </li>
    <li><a href="#usage">Usage</a></li>
    <li><a href="#contact">Contact</a></li>
    <li><a href="#acknowledgments">Acknowledgments</a></li>
  </ol>
</details>

---

<!-- ABOUT THE PROJECT -->
## About The Project

<div align="center">
  <a href="preview/fotoprint.mp4"><img src="preview/fotoprint.gif" alt="FotoPrint demo" width="800"></a>
  <br>
  <a href="preview/fotoprint.mp4">Click here to watch/download the video demo »</a>
</div>

This repository contains **FotoPrint**, an academic project developed from scratch in **2024** for the *Multimedia Content Production (Produção de Conteúdos Multimédia)* course at **[ISEL (Instituto Superior de Engenharia de Lisboa)](https://www.isel.pt/)**.

The primary goal of this project is to learn how an editor works inside: drawing objects, finding the one under the pointer, moving it and saving the result.

> [!NOTE]
> The project was revised after the course: uploaded pictures, resizing, PNG export and automated tests were added.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

### Built With

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-5FA04E?style=for-the-badge&logo=nodedotjs&logoColor=white)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

### Features & Key Highlights

**Objects Palette:** choose a shape and place it on the canvas.

**Text and Pictures:** write text or upload an image, which keeps its proportions.

**Drag and Resize:** the selected object comes to the front and follows the pointer.

**Save as PNG:** the drawing can be downloaded as an image.

<div align="center">
  <img src="preview/fotoprint.png" alt="FotoPrint with shapes, text and an uploaded picture" width="800">
  <br>
  <em>FotoPrint with shapes, text and an uploaded picture</em>
</div>

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

<!-- ARCHITECTURE -->
## Architecture

```mermaid
flowchart LR
    U[Mouse and buttons] --> M[FotoPrintManager.js]
    M --> F[FotoPrint.js]
    F --> P[Pool of objects]
    P --> D[DrawingObjects.js]
    D --> C[Canvas]
```

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

<!-- LESSONS LEARNED -->
## Lessons Learned

* **Canvas coordinates:** pointer positions must be converted to the canvas space, or dragging fails on scrolled and resized pages.
* **One interface for all shapes:** every object knows how to draw itself and whether the pointer is over it.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

<!-- GETTING STARTED -->
## Getting Started

### Prerequisites

* A modern browser
* Python 3, to serve the files
* Node.js 22 or later, only for the tests

### Installation & Running Locally

1. Clone the repository
   ```bash
   git clone https://github.com/belarminooO/fotoprint-canvas-editor.git
   cd fotoprint-canvas-editor
   ```
2. Start a local server
   ```bash
   python3 -m http.server 8000 --bind 127.0.0.1
   ```
3. Open `http://localhost:8000` in the browser.
4. Run the tests (optional)
   ```bash
   npm test
   ```

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

<!-- USAGE -->
## Usage

Click an object in the palette and then on the canvas. Drag the objects, change their colour and size, and save the image.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

<!-- CONTACT -->
## Contact

Belarmino Sacate - [LinkedIn Profile](https://www.linkedin.com/in/belarmino-sacate-1b830037b/) - [GitHub Profile](https://github.com/belarminooO)

Project Link: [https://github.com/belarminooO/fotoprint-canvas-editor](https://github.com/belarminooO/fotoprint-canvas-editor)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

---

<!-- ACKNOWLEDGMENTS -->
## Acknowledgments

* [ISEL (Instituto Superior de Engenharia de Lisboa)](https://www.isel.pt/)
* [Bootstrap](https://getbootstrap.com/)
* [MDN Web Docs](https://developer.mozilla.org/)

<p align="right">(<a href="#readme-top">back to top</a>)</p>
