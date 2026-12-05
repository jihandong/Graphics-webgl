let Shape = {

   sphere: (m, n) => {
      let p = (u, v) => {
         let theta = 2 * Math.PI * u;
         let phi = Math.PI * v - Math.PI / 2;
         let x = Math.cos(theta) * Math.cos(phi), y = Math.sin(theta) * Math.cos(phi), z = Math.sin(phi);
         return [x, y, z, x, y, z, u, v];
      }
      let vertices = [];
      for (let i = 0;i < m;i++)
         for (let j = 0;j < n;j++) {
            let u0 = i / m, u1 = (i + 1) / m;
            let v0 = j / n, v1 = (j + 1) / n;

            vertices.push(p(u0, v0));
            vertices.push(p(u1, v0));
            vertices.push(p(u0, v1));

            vertices.push(p(u0, v1));
            vertices.push(p(u1, v0));
            vertices.push(p(u1, v1));
         }
      return new Float32Array(vertices.flat());
   },

   // NOTE: conical frustum now, but seems not very obvious
   cylinder: (n, endRadius = 1) => {
      let vertices = [];
      const slope = (endRadius - 1) / 2;
      for (let i = 0;i < n;i++) {
         let u0 = i / n;
         let u1 = (i + 1) / n;
         let x0 = Math.cos(2 * Math.PI * u0);
         let y0 = Math.sin(2 * Math.PI * u0);
         let x1 = Math.cos(2 * Math.PI * u1);
         let y1 = Math.sin(2 * Math.PI * u1);
         vertices.push(
            endRadius * x0, endRadius * y0, -1, x0, y0, slope, u0, 0,
            x0, y0, 1, x0, y0, slope, u0, 1,
            x1, y1, 1, x1, y1, slope, u1, 1,
            endRadius * x1, endRadius * y1, -1, x1, y1, slope, u1, 0,
            endRadius * x0, endRadius * y0, -1, x0, y0, slope, u0, 0,
            x1, y1, 1, x1, y1, slope, u1, 1,

            x0, y0, 1, 0, 0, 1, 0, 1, x1, y1, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0, 1, 0, 1,
            endRadius * x0, endRadius * y0, -1, 0, 0, -1, 0, 0,
            endRadius * x1, endRadius * y1, -1, 0, 0, -1, 0, 0,
            0, 0, -1, 0, 0, -1, 0, 0,
         );
      }
      return new Float32Array(vertices);
   },

   cube: () => new Float32Array([
      1, -1, 1, 1, 0, 0, 0, 1, 1, 1, -1, 1, 0, 0, 1, 0, 1, -1, -1, 1, 0, 0, 0, 0,
      1, -1, 1, 1, 0, 0, 0, 1, 1, 1, -1, 1, 0, 0, 1, 0, 1, 1, 1, 1, 0, 0, 1, 1,
      -1, -1, 1, -1, 0, 0, 0, 1, -1, 1, -1, -1, 0, 0, 1, 0, -1, -1, -1, -1, 0, 0, 0, 0,
      -1, -1, 1, -1, 0, 0, 0, 1, -1, 1, -1, -1, 0, 0, 1, 0, -1, 1, 1, -1, 0, 0, 1, 1,

      -1, 1, 1, 0, 1, 0, 0, 1, 1, 1, -1, 0, 1, 0, 1, 0, -1, 1, -1, 0, 1, 0, 0, 0,
      -1, 1, 1, 0, 1, 0, 0, 1, 1, 1, -1, 0, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1,
      -1, -1, 1, 0, -1, 0, 0, 1, 1, -1, -1, 0, -1, 0, 1, 0, -1, -1, -1, 0, -1, 0, 0, 0,
      -1, -1, 1, 0, -1, 0, 0, 1, 1, -1, -1, 0, -1, 0, 1, 0, 1, -1, 1, 0, -1, 0, 1, 1,

      -1, 1, 1, 0, 0, 1, 0, 1, 1, -1, 1, 0, 0, 1, 1, 0, -1, -1, 1, 0, 0, 1, 0, 0,
      -1, 1, 1, 0, 0, 1, 0, 1, 1, -1, 1, 0, 0, 1, 1, 0, 1, 1, 1, 0, 0, 1, 1, 1,
      -1, 1, -1, 0, 0, -1, 0, 1, 1, -1, -1, 0, 0, -1, 1, 0, -1, -1, -1, 0, 0, -1, 0, 0,
      -1, 1, -1, 0, 0, -1, 0, 1, 1, -1, -1, 0, 0, -1, 1, 0, 1, 1, -1, 0, 0, -1, 1, 1,
   ]),
}

