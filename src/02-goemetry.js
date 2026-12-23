import * as THREE      from '../node_modules/three/build/three.module.js'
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
        // const controls = new OrbitControls(this._camera, this._container);
        // controls.enableDamping = true;
        // this._controls = controls;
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

    _setupModel() {        
        //const geometry = new THREE.BoxGeometry(1, 1, 1);// 정육면체 생성
        //const geometry = new THREE.CircleGeometry(1, 16, 0, Math.PI/2); // 원 생성
        //const geometry = new THREE.ConeGeometry(1, 3, 8); // 콘 생성
        //const geometry = new THREE.CylinderGeometry(); // 원기둥 생성
        //const geometry = new THREE.SphereGeometry(1, 32, 32); // 구 생성
        //const geometry = new THREE.RingGeometry(); // 구 생성
        //const geometry = new THREE.PlaneGeometry(); // 구 생성
        const geometry = new THREE.TorusGeometry(1, 0.4, 16, 100); // 구 생성
        const fillMaterial = new THREE.MeshPhongMaterial({color: 0x515151}); // 파란색 재질
        const cube = new THREE.Mesh( geometry, fillMaterial);

        const lineMaterial = new THREE.LineBasicMaterial({ color: 0xffff00 });
        const line = new THREE.LineSegments(
            new THREE.WireframeGeometry(geometry), lineMaterial);

        const group = new THREE.Group();
        group.add(cube);
        group.add(line);

        this._scene.add(group);
        this._cube = group;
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