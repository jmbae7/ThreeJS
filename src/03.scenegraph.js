import * as THREE from '../node_modules/three/build/three.module.js';
import {OrbitControls} from "../node_modules/three/examples/jsm/controls/OrbitControls.js"

class App {
    constructor() {
        //const container = document.getElementById("webgl-container");
        const container = document.querySelector("#webgl-container");
        this._container = container;

        // 렌더러 생성
        this._renderer = new THREE.WebGLRenderer({antialias: true});
        this._renderer.setPixelRatio(window.devicePixelRatio);
        container.appendChild(this._renderer.domElement);

        // 장면 생성
        this._scene = new THREE.Scene();

        // 기본 구성 요소 설정
        this._setupCamera();
        this._setupLight();
        this._setupModel();
        this._setupControls();

        // 화면 크기 변경 처리
        window.addEventListener("resize", () => this.resize());
        //window.onresize = this.resize.bind(this);
        this.resize();

        // 애니메이션 시작
        requestAnimationFrame((time) => this.render(time));
    }

    _setupControls() {
        new OrbitControls(this._camera, this._container);
    }

    _setupCamera() {
        const width = this._container.clientWidth;
        const height = this._container.clientHeight;

        this._camera = new THREE.PerspectiveCamera(
            75,
            width / height,
            0.1,
            100
        );

        this._camera.position.z = 50;
    }

     _setupLight() {
        const light = new THREE.DirectionalLight(
            0xffffff,   //color
            2           //intensity
        );

        light.position.set(1, 1, 2);
        this._scene.add(light);
    }

    _setupModel() {
        const solarSystem = new THREE.Object3D();
        this._scene.add(solarSystem);  
        
        const radius = 1;
        const widthSegments = 12;
        const heightSegments = 12;
        const sphereGeometry = new THREE.SphereGeometry(radius, widthSegments, heightSegments); 

        const sunMaterial = new THREE.MeshPhongMaterial({
            emissive: 0xffff00, flatShading: true});

        const sunMesh = new THREE.Mesh(sphereGeometry, sunMaterial);
        sunMesh.scale.setScalar(3.0);
        solarSystem.add(sunMesh);   
    }

    resize() {
        const width = this._container.clientWidth;
        const height = this._container.clientHeight;

        if (width === 0 || height === 0) return;

        this._camera.aspect = width / height;
        this._camera.updateProjectionMatrix();

        this._renderer.setSize(width, height);
    }

    render(time) {
        this.update(time);
        this._renderer.render( this._scene, this._camera);
        requestAnimationFrame((time) => this.render(time));
    }

    update(time) {
        const seconds = time * 0.001;
        // this._cube.rotation.x = seconds;
        // this._cube.rotation.y = seconds;
    }

}

window.onload = function() {
    new App();
}