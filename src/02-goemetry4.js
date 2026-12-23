import * as THREE      from '../node_modules/three/build/three.module.js'
import {OrbitControls} from "../node_modules/three/examples/jsm/controls/OrbitControls.js"
import {FontLoader}    from "../node_modules/three/examples/jsm/loaders/FontLoader.js"
import {TextGeometry} from "../node_modules/three/examples/jsm/geometries/TextGeometry.js"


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

        this._camera.position.z = 15;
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
            
        const fontLoader = new FontLoader();
        async function loadFont(that) {
            const url = "../node_modules/three/examples/fonts/helvetiker_regular.typeface.json";
            const font = await new Promise((resolve, reject) => {
                fontLoader.load(url, resolve, undefined, reject);
            });

            const geometry = new TextGeometry("BAE", {
                font: font,
                size: 5,
                height: 0.05,
                curveSegments: 4,
                //setting for ExtrudeGeometry
                bevelEnabled: false,
                bevelThickness: 0.7,
                bevelSize: 0.7,
                bevelSegments: 2
            });

            const fillMaterial = new THREE.MeshPhongMaterial({color: 0x515151}); // 파란색 재질
            const cube = new THREE.Mesh( geometry, fillMaterial);

            const lineMaterial = new THREE.LineBasicMaterial({ color: 0xffff00 });
            const line = new THREE.LineSegments(
                new THREE.WireframeGeometry(geometry), lineMaterial);

            const group = new THREE.Group();
            group.add(cube);
            group.add(line);

            that._scene.add(group);
            that._cube = group;
        };
        loadFont(this);

        
            
        
    }

    
     _setupModel6_ExtrudeGeometry() {        
            
        //하트
        const shape = new THREE.Shape();

        const x = -2.5, y = -5;
        shape.moveTo(x + 2.5, y + 2.5);
        shape.bezierCurveTo(x + 2.5, y + 2.5, x + 2, y, x, y);
        shape.bezierCurveTo(x - 3, y, x - 3, y + 3.5, x - 3, y + 3.5);
        shape.bezierCurveTo(x - 3, y + 5.5, x - 1.5, y + 7.7, x + 2.5, y + 9.5);
        shape.bezierCurveTo(x + 6, y + 7.7, x + 8, y + 4.5, x + 8, y + 3.5);
        shape.bezierCurveTo(x + 8, y + 3.5, x + 8, y, x + 5, y);
        shape.bezierCurveTo(x + 3.5, y, x + 2.5, y + 2.5, x + 2.5, y + 2.5);
        
        const settings = {
            steps: 2,
            depth: 2,
            bevelEnabled: true,
            bevelThickness: 0.1,
            bevelSize: 0.1,
            bevelSegments: 1
        };
        const geometry = new THREE.ExtrudeGeometry(shape, settings);
            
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

    _setupModel5_LatheGeometry() {        
            
        const points = [];
        for (let i = 0; i < 10; i++) {
            points.push(new THREE.Vector2(Math.sin(i * 0.2) * 3 + 3, (i - 5) * .8));
        }

        // const geometry = new THREE.BufferGeometry();
        // geometry.setFromPoints(points);

        // const material = new THREE.LineBasicMaterial({color: 0xffff00});
        // const line = new THREE.Line(geometry, material);

        //this._scene.add(line);

        const geometry = new THREE.LatheGeometry(points, 30, );
            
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


    _setupModel4_TubeGeometry() {        
            
        class CustomSinCurve extends THREE.Curve {
            constructor(scale) {
                super();
                this.scale = scale;
            }

            getPoint(t) {
                const tx = t * 3 - 1.5;
                const ty = Math.sin(2 * Math.PI * t);
                const tz = 0;
                return new THREE.Vector3(tx, ty, tz).multiplyScalar(this.scale);
            }
        }

        const path = new CustomSinCurve(4);
        const geometry = new THREE.TubeGeometry(path);   
            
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

        
    _setupModel3_Curve() {
        class CustomSinCurve extends THREE.Curve {
            constructor(scale) {
                super();
                this.scale = scale;
            }

            getPoint(t) {
                const tx = t * 3 - 1.5;
                const ty = Math.sin(2 * Math.PI * t);
                const tz = 0;
                return new THREE.Vector3(tx, ty, tz).multiplyScalar(this.scale);
            }
        }

        const path = new CustomSinCurve(4);

        const geometry = new THREE.BufferGeometry(path);
        const points = path.getPoints(30);
        geometry.setFromPoints(points);

        const material = new THREE.LineBasicMaterial({color: 0xffff00});
        const line = new THREE.Line(geometry, material);

        this._scene.add(line);
    }
    _setupModel2_Shape() {        
            
            const shape = new THREE.Shape();
            const x = -2.5, y = -5;
            shape.moveTo(x + 2.5, y + 2.5);
            shape.bezierCurveTo(x + 2.5, y + 2.5, x + 2, y, x, y);
            shape.bezierCurveTo(x - 3, y, x - 3, y + 3.5, x - 3, y + 3.5);
            shape.bezierCurveTo(x - 3, y + 5.5, x - 1.5, y + 7.7, x + 2.5, y + 9.5);
            shape.bezierCurveTo(x + 6, y + 7.7, x + 8, y + 4.5, x + 8, y + 3.5);
            shape.bezierCurveTo(x + 8, y + 3.5, x + 8, y, x + 5, y);
            shape.bezierCurveTo(x + 3.5, y, x + 2.5, y + 2.5, x + 2.5, y + 2.5);

            const geometry = new THREE.ShapeGeometry(shape);     
            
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

    _setupModel_Shape() { 
        //네모    
        // const shape = new THREE.Shape();
        // shape.moveTo(1, 1);
        // shape.lineTo(1, -1);
        // shape.lineTo(-1, -1);
        // shape.lineTo(-1, 1);
        // shape.closePath();

        //하트
        const shape = new THREE.Shape();
        const x = -2.5, y = -5;
        shape.moveTo(x + 2.5, y + 2.5);
        shape.bezierCurveTo(x + 2.5, y + 2.5, x + 2, y, x, y);
        shape.bezierCurveTo(x - 3, y, x - 3, y + 3.5, x - 3, y + 3.5);
        shape.bezierCurveTo(x - 3, y + 5.5, x - 1.5, y + 7.7, x + 2.5, y + 9.5);
        shape.bezierCurveTo(x + 6, y + 7.7, x + 8, y + 4.5, x + 8, y + 3.5);
        shape.bezierCurveTo(x + 8, y + 3.5, x + 8, y, x + 5, y);
        shape.bezierCurveTo(x + 3.5, y, x + 2.5, y + 2.5, x + 2.5, y + 2.5);

        const geometry = new THREE.BufferGeometry();        
        const points = shape.getPoints();
        geometry.setFromPoints(points);

        const material = new THREE.LineBasicMaterial({color: 0xffff00});
        const line = new THREE.Line(geometry, material);

        this._scene.add(line);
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