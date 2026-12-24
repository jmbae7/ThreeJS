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

        this._camera.position.z = 5;
    }

     _setupLight() {
        const light = new THREE.DirectionalLight(
            0xffffff,   //color
            2           //intensity
        );

        light.position.set(1, 1, 2);
        this._scene.add(light);
    }

    
    _setupModel_Line() {
        const vertices = [
            -1, 1, 0,
            1, 1, 0,
            -1, -1, 0,
            1, -1, 0,
        ];

        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute("position",
            new THREE.Float32BufferAttribute(vertices, 3));

        // const material = new THREE.LineBasicMaterial({
        //     color: 0xff0000
        // });

        const material = new THREE.LineDashedMaterial({
            color: 0xffff00,
            dashSize: 0.2,
            gapSize: 0.1,
            scale: 2
        });

        //const line = new THREE.Line(geometry, material);
        const line = new THREE.LineLoop(geometry, material);
        line.computeLineDistances(); // LineDashedMaterial Material을 사용할 경우에 점선이 보이도록 설정
        this._scene.add(line);   
    }


    _setupModel_PointsMaterial() {
        const vertices = [];
        for(let i = 0; i < 10000; i++) {
            const x = THREE.MathUtils.randFloatSpread(5);
            const y = THREE.MathUtils.randFloatSpread(5);
            const z = THREE.MathUtils.randFloatSpread(5);

            vertices.push(x, y, z);
        }

        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute(
            "position",
            new THREE.Float32BufferAttribute(vertices, 3)
        );

        //포인터를 원으로 바꾸기  1/3
        //const sprite = new THREE.TextureLoader().load("../assets/sprites/disc.png");

        const material = new THREE.PointsMaterial({
            // map: sprite, //포인터를 원으로 바꾸기  2/3
            // aplhaMap: 0.5,//포인터를 원으로 바꾸기  3/3
            color: 0xff0000,
            size: 1,
            sizeAttenuation: false, // 카메라와의 거리에 따라 점의 크기가 달라지지 않도록 설정
        });

        const points = new THREE.Points(geometry, material);
        this._scene.add(points);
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
    }

}

window.onload = function() {
    new App();
}