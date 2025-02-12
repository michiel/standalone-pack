import * as THREE from 'three';
import SpriteText from 'three-spritetext';
import ForceGraph3D from '3d-force-graph';

function addFullScreenButton() {
  document.addEventListener("DOMContentLoaded", function () {
    const btn = document.createElement("button");
    btn.className = "fixed-button"; // Add the class here

    btn.onclick = function () {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen();
      } else if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    };
    document.body.appendChild(btn);
  });
}

function setProjectName() {
  document.addEventListener("DOMContentLoaded", function () {
    let projectName = (window.graphConfig || {}).name || 'Unknown';
    document.getElementById('projectName').innerText = projectName;
  });
}

// TODO the export should clean this
function cleanLinkText(text) {
  text = text.replace(/\\n/g, ' ');
  if (text == "null") {
    return "";
  } else {
    return text;
  }
}

// function that take a string and inserts newlines at spaces after a certain length
function insertNewlines(str, len=15) {
  let result = '';
  while (str.length > len) {
    let breakpoint = str.lastIndexOf(' ', len);
    if (breakpoint === -1) {
      breakpoint = len;
    }
    result += str.substr(0, breakpoint) + '\n';
    str = str.substr(breakpoint).trim();
  }
  return result + str;
}

function onNodeClick(node) {
  // Aim at node from outside it
  const distance = 40;
  const distRatio = 1 + distance/Math.hypot(node.x, node.y, node.z);

  const newPos = node.x || node.y || node.z
    ? { x: node.x * distRatio, y: node.y * distRatio, z: node.z * distRatio }
    : { x: 0, y: 0, z: distance }; // special case if node is in (0,0,0)

  Graph.cameraPosition(
    newPos, // new position
    node, // lookAt ({ x, y, z })
    3000  // ms transition duration
  );
}

function getNodeColor(node) {
  if (window.graphConfig && window.graphConfig.layers && window.graphConfig.layers[node.layer]) {
    let val = window.graphConfig.layers[node.layer].background_color;
    return `#${val}`;
  } else {
    return "#dddddd";
  }
}

function getNodeBackgroundColor(node) {
  let val = 'dddddd';
  if (window.graphConfig && window.graphConfig.layers && window.graphConfig.layers[node.layer]) {
    val = window.graphConfig.layers[node.layer].text_color;
  }
  val = hexToRgba(val, 0.4);
  return `#${val}`;
}

function hexToRgba(hex, alpha = 1) {
    // Remove the hash if it exists
    hex = hex.replace(/^#/, "");
    
    // Parse r, g, b values
    let r, g, b;
    if (hex.length === 3) {
        r = parseInt(hex[0] + hex[0], 16);
        g = parseInt(hex[1] + hex[1], 16);
        b = parseInt(hex[2] + hex[2], 16);
    } else if (hex.length === 6) {
        r = parseInt(hex.substring(0, 2), 16);
        g = parseInt(hex.substring(2, 4), 16);
        b = parseInt(hex.substring(4, 6), 16);
    } else {
        throw new Error("Invalid hex color format");
    }
    
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

const Graph = new ForceGraph3D(document.getElementById('3d-graph'))
    .graphData(window.graphData)
    .linkDirectionalParticles(1)
    .linkDirectionalParticleSpeed(0.003)
    .linkDirectionalArrowLength(5)
    .linkDirectionalArrowRelPos(1)
    .linkWidth(2)
    .linkThreeObjectExtend(true)
    .linkThreeObject(link => {
      let label = cleanLinkText(link.name);
      const sprite = new SpriteText(`${label}`);
      sprite.color = 'lightgrey';
      sprite.textHeight = 1.5;
      return sprite;
    })
    .linkPositionUpdate((sprite, { start, end }) => {
      const middlePos = Object.assign(...['x', 'y', 'z'].map(c => ({
        [c]: start[c] + (end[c] - start[c]) / 2 // calc middle point
      })));

      // Position sprite
      Object.assign(sprite.position, middlePos);
    })
    .onNodeClick(onNodeClick)
    // .nodeAutoColorBy('layer')
    .nodeColor(getNodeColor)
    .nodeThreeObject(node => {
      const sprite = new SpriteText(insertNewlines(node.name));
      sprite.material.depthWrite = true; // make sprite background transparent
      // sprite.color = node.color;
      sprite.color = getNodeColor(node);
      sprite.textHeight = 5;
      // sprite.backgroundColor = "rgba(0,0,0,0.7)";
      sprite.backgroundColor = getNodeBackgroundColor(node);
      return sprite;
    });

// Spread nodes a little wider
Graph.d3Force('charge').strength(-120);

addFullScreenButton();
setProjectName();
