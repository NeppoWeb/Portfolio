// Store technology icons as SVG drawings indexed by skill name.
(() => {
  const marks = {
    Python:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11.858 0c-.978.005-1.913.088-2.736.234C6.7.662 6.26 1.558 6.26 3.21v2.182h5.725v.727H4.111c-1.664 0-3.121 1-3.577 2.903-.526 2.181-.549 3.542 0 5.82.407 1.694 1.379 2.902 3.043 2.902h1.969v-2.616c0-1.89 1.635-3.557 3.576-3.557h5.72c1.591 0 2.862-1.31 2.862-2.91v-5.45c0-1.553-1.309-2.718-2.863-2.977A18 18 0 0 0 11.858 0M8.762 1.755c.591 0 1.074.491 1.074 1.095 0 .601-.483 1.087-1.074 1.087A1.08 1.08 0 0 1 7.688 2.85c0-.604.48-1.095 1.074-1.095m9.656 4.364v2.543c0 1.971-1.671 3.63-3.577 3.63H9.122c-1.566 0-2.862 1.34-2.862 2.91v5.452c0 1.551 1.349 2.464 2.862 2.91 1.813.532 3.55.628 5.72 0 1.44-.418 2.862-1.258 2.862-2.91V18.47h-5.719v-.727h8.582c1.664 0 2.284-1.16 2.862-2.903.598-1.793.573-3.518 0-5.819-.41-1.656-1.196-2.903-2.862-2.903zm-3.216 13.807a1.08 1.08 0 0 1 1.074 1.088c0 .604-.48 1.094-1.074 1.094-.592 0-1.075-.49-1.075-1.094 0-.601.483-1.088 1.075-1.088"/></svg>',
    PHP: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.01 10.207h-.944l-.515 2.648h.838c.556 0 .97-.105 1.242-.314.272-.21.455-.559.55-1.049.092-.47.05-.802-.124-.995-.175-.193-.523-.29-1.047-.29zM12 5.688C5.373 5.688 0 8.514 0 12s5.373 6.313 12 6.313S24 15.486 24 12c0-3.486-5.373-6.312-12-6.312zm-3.26 7.451c-.261.25-.575.438-.917.551-.336.108-.765.164-1.285.164H5.357l-.327 1.681H3.652l1.23-6.326h2.65c.797 0 1.378.209 1.744.628.366.418.476 1.002.33 1.752a2.836 2.836 0 0 1-.305.847c-.143.255-.33.49-.561.703zm4.024.715l.543-2.799c.063-.318.039-.536-.068-.651-.107-.116-.336-.174-.687-.174H11.46l-.704 3.625H9.388l1.23-6.327h1.367l-.327 1.682h1.218c.767 0 1.295.134 1.586.401s.378.7.263 1.299l-.572 2.944h-1.389zm7.597-2.265a2.782 2.782 0 0 1-.305.847c-.143.255-.33.49-.561.703a2.44 2.44 0 0 1-.917.551c-.336.108-.765.164-1.286.164h-1.18l-.327 1.682h-1.378l1.23-6.326h2.649c.797 0 1.378.209 1.744.628.366.417.477 1.001.331 1.751zM17.766 10.207h-.943l-.516 2.648h.838c.557 0 .971-.105 1.242-.314.272-.21.455-.559.551-1.049.092-.47.049-.802-.125-.995s-.524-.29-1.047-.29z"/></svg>',
    MySQL:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.405 5.501c-.115 0-.193.014-.274.033v.013h.014c.054.104.146.18.214.273.054.107.1.214.154.32l.014-.015c.094-.066.14-.172.14-.333-.04-.047-.046-.094-.08-.14-.04-.067-.126-.1-.18-.153zM5.77 18.695h-.927a50.854 50.854 0 00-.27-4.41h-.008l-1.41 4.41H2.45l-1.4-4.41h-.01a72.892 72.892 0 00-.195 4.41H0c.055-1.966.192-3.81.41-5.53h1.15l1.335 4.064h.008l1.347-4.064h1.095c.242 2.015.384 3.86.428 5.53zm4.017-4.08c-.378 2.045-.876 3.533-1.492 4.46-.482.716-1.01 1.073-1.583 1.073-.153 0-.34-.046-.566-.138v-.494c.11.017.24.026.386.026.268 0 .483-.075.647-.222.197-.18.295-.382.295-.605 0-.155-.077-.47-.23-.944L6.23 14.615h.91l.727 2.36c.164.536.233.91.205 1.123.4-1.064.678-2.227.835-3.483zm12.325 4.08h-2.63v-5.53h.885v4.85h1.745zm-3.32.135l-1.016-.5c.09-.076.177-.158.255-.25.433-.506.648-1.258.648-2.253 0-1.83-.718-2.746-2.155-2.746-.704 0-1.254.232-1.65.697-.43.508-.646 1.256-.646 2.245 0 .972.19 1.686.574 2.14.35.41.877.615 1.583.615.264 0 .506-.033.725-.098l1.325.772.36-.622zM15.5 17.588c-.225-.36-.337-.94-.337-1.736 0-1.393.424-2.09 1.27-2.09.443 0 .77.167.977.5.224.362.336.936.336 1.723 0 1.404-.424 2.108-1.27 2.108-.445 0-.77-.167-.978-.5zm-1.658-.425c0 .47-.172.856-.516 1.156-.344.3-.803.45-1.384.45-.543 0-1.064-.172-1.573-.515l.237-.476c.438.22.833.328 1.19.328.332 0 .593-.073.783-.22a.754.754 0 00.3-.615c0-.33-.23-.61-.648-.845-.388-.213-1.163-.657-1.163-.657-.422-.307-.632-.636-.632-1.177 0-.45.157-.81.47-1.085.315-.278.72-.415 1.22-.415.512 0 .98.136 1.4.41l-.213.476a2.726 2.726 0 00-1.064-.23c-.283 0-.502.068-.654.206a.685.685 0 00-.248.524c0 .328.234.61.666.85.393.215 1.187.67 1.187.67.433.305.648.63.648 1.168zm9.382-5.852c-.535-.014-.95.04-1.297.188-.1.04-.26.04-.274.167.055.053.063.14.11.214.08.134.218.313.346.407.14.11.28.216.427.31.26.16.555.255.81.416.145.094.293.213.44.313.073.05.12.14.214.172v-.02c-.046-.06-.06-.147-.105-.214-.067-.067-.134-.127-.2-.193a3.223 3.223 0 00-.695-.675c-.214-.146-.682-.35-.77-.595l-.013-.014c.146-.013.32-.066.46-.106.227-.06.435-.047.67-.106.106-.027.213-.06.32-.094v-.06c-.12-.12-.21-.283-.334-.395a8.867 8.867 0 00-1.104-.823c-.21-.134-.476-.22-.697-.334-.08-.04-.214-.06-.26-.127-.12-.146-.19-.34-.275-.514a17.69 17.69 0 01-.547-1.163c-.12-.262-.193-.523-.34-.763-.69-1.137-1.437-1.826-2.586-2.5-.247-.14-.543-.2-.856-.274-.167-.008-.334-.02-.5-.027-.11-.047-.216-.174-.31-.235-.38-.24-1.364-.76-1.644-.072-.18.434.267.862.422 1.082.115.153.26.328.34.5.047.116.06.235.107.356.106.294.207.622.347.897.073.14.153.287.247.413.054.073.146.107.167.227-.094.136-.1.334-.154.5-.24.757-.146 1.693.194 2.25.107.166.362.534.703.393.3-.12.234-.5.32-.835.02-.08.007-.133.048-.187v.015c.094.188.188.367.274.555.206.328.566.668.867.895.16.12.287.328.487.402v-.02h-.015c-.043-.058-.1-.086-.154-.133a3.445 3.445 0 01-.35-.4 8.76 8.76 0 01-.747-1.218c-.11-.21-.202-.436-.29-.643-.04-.08-.04-.2-.107-.24-.1.146-.247.273-.32.453-.127.288-.14.642-.188 1.01-.027.007-.014 0-.027.014-.214-.052-.287-.274-.367-.46-.2-.475-.233-1.238-.06-1.785.047-.14.247-.582.167-.716-.042-.127-.174-.2-.247-.303a2.478 2.478 0 01-.24-.427c-.16-.374-.24-.788-.414-1.162-.08-.173-.22-.354-.334-.513-.127-.18-.267-.307-.368-.52-.033-.073-.08-.194-.027-.274.014-.054.042-.075.094-.09.088-.072.335.022.422.062.247.1.455.194.662.334.094.066.195.193.315.226h.14c.214.047.455.014.655.073.355.114.675.28.962.46a5.953 5.953 0 012.085 2.286c.08.154.115.295.188.455.14.33.313.663.455.982.14.315.275.636.476.897.1.14.502.213.682.286.133.06.34.115.46.188.23.14.454.3.67.454.11.076.443.243.463.378z"/></svg>',
    Figma:
      '<svg viewBox="0 0 32 48" aria-hidden="true" style="stroke:none"><path fill="#f24e1e" d="M16 0H8a8 8 0 0 0 0 16h8Z"/><path fill="#ff7262" d="M16 0h8a8 8 0 0 1 0 16h-8Z"/><path fill="#a259ff" d="M16 16H8a8 8 0 0 0 0 16h8Z"/><circle fill="#1abcfe" cx="24" cy="24" r="8"/><path fill="#0acf83" d="M16 32H8a8 8 0 1 0 8 8Z"/></svg>',
    WordPress:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.469 6.825c.84 1.537 1.318 3.3 1.318 5.175 0 3.979-2.156 7.456-5.363 9.325l3.295-9.527c.615-1.54.82-2.771.82-3.864 0-.405-.026-.78-.07-1.11m-7.981.105c.647-.03 1.232-.105 1.232-.105.582-.075.514-.93-.067-.899 0 0-1.755.135-2.88.135-1.064 0-2.85-.15-2.85-.15-.585-.03-.661.855-.075.885 0 0 .54.061 1.125.09l1.68 4.605-2.37 7.08L5.354 6.9c.649-.03 1.234-.1 1.234-.1.585-.075.516-.93-.065-.896 0 0-1.746.138-2.874.138-.2 0-.438-.008-.69-.015C4.911 3.15 8.235 1.215 12 1.215c2.809 0 5.365 1.072 7.286 2.833-.046-.003-.091-.009-.141-.009-1.06 0-1.812.923-1.812 1.914 0 .89.513 1.643 1.06 2.531.411.72.89 1.643.89 2.977 0 .915-.354 1.994-.821 3.479l-1.075 3.585-3.9-11.61.001.014zM12 22.784c-1.059 0-2.081-.153-3.048-.437l3.237-9.406 3.315 9.087c.024.053.05.101.078.149-1.12.393-2.325.609-3.582.609M1.211 12c0-1.564.336-3.05.935-4.39L7.29 21.709C3.694 19.96 1.212 16.271 1.211 12M12 0C5.385 0 0 5.385 0 12s5.385 12 12 12 12-5.385 12-12S18.615 0 12 0"/></svg>',
    Flask:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10.773 2.878c-.013 1.434.322 4.624.445 5.734l-8.558 3.83c-.56-.959-.98-2.304-1.237-3.38l-.06.027c-.205.09-.406.053-.494-.088l-.011-.018-.82-1.506c-.058-.105-.05-.252.024-.392a.78.78 0 0 1 .358-.331l9.824-4.207c.146-.064.299-.063.4.004.106.062.127.128.13.327Zm.68 7c.523 1.97.675 2.412.832 2.818l-7.263 3.7a19.35 19.35 0 0 1-1.81-2.83l8.24-3.689Zm12.432 8.786h.003c.283.402-.047.657-.153.698l-.947.37c.037.125.035.319-.217.414l-.736.287c-.229.09-.398-.059-.42-.2l-.025-.125c-4.427 1.784-7.94 1.685-10.696.647-1.981-.745-3.576-1.983-4.846-3.379l6.948-3.54c.721 1.431 1.586 2.454 2.509 3.178 2.086 1.638 4.415 1.712 5.793 1.563l-.047-.233c-.015-.077.007-.135.086-.165l.734-.288a.302.302 0 0 1 .342.086l.748-.288a.306.306 0 0 1 .341.086l.583.89Z"/></svg>',
    Pandas:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.922 0h2.623v18.104h-2.623zm-4.126 12.94h2.623v2.57h-2.623zm0-7.037h2.623v5.446h-2.623zm0 11.197h2.623v5.446h-2.623zM4.456 5.896h2.622V24H4.455zm4.213 2.559h2.623v2.57H8.67zm0 4.151h2.623v5.447H8.67zm0-11.187h2.623v5.446H8.67Z"/></svg>',
    GitHub:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>',
  };
  const get = (s) => document.querySelector(s),
    make = (tag, cl, str = "") => {
      const e = document.createElement(tag);
      e.className = cl;
      e.textContent = str;
      return e;
    };
  const svg = (body) => '<svg viewBox="0 0 24 24">' + body + "</svg>";
  const stroke = (d) =>
    svg(
      '<path stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="' +
        d +
        '"/>',
    );
  marks.JavaScript = svg(
    '<rect width="24" height="24" fill="#f7df1e"/><text x="5" y="21" font-size="14" font-weight="bold" fill="#161625">JS</text>',
  );
  marks.Java = svg(
    '<path fill="none" stroke="#ff8748" stroke-width="1.6" d="M14 1C15 5 6 6 12 11M18 5Q12 8 15 11"/><path stroke="#65cfff" fill="none" stroke-width="1.6" d="M4 13Q12 16 18 13L16 18Q12 20 7 18ZM18 13C24 10 22 17 17 17M3 20Q12 24 21 20"/>',
  );
  marks.Oracle = svg(
    '<rect x="2" y="6" rx="6" width="20" height="12" fill="none" stroke="#ff5656" stroke-width="3"/>',
  );
  marks.SQL = stroke(
    "M3 6C3 1 21 1 21 6S3 11 3 6V18C3 23 21 23 21 18V6M3 12C3 17 21 17 21 12",
  );
  marks.HTML5 = svg(
    '<path fill="#f65a29" d="M2 1H22L20 21L12 23L4 21Z"/><path fill="white" d="M6 5H18L17.8 8H9L9.2 10H17.5L17 17L12 19L7 17L6.8 14H10V15L12 16L14.3 15L14.5 13H6.6Z"/>',
  );
  marks.CSS3 = svg(
    '<path fill="#268cff" d="M2 1H22L20 21L12 23L4 21Z"/><path fill="white" d="M6 5H18L17 17L12 19L7 17L6.8 14H10V15L12 16L14.3 15L14.5 13H8L7.8 10H15V8H6.2Z"/>',
  );
  marks.Visual = svg(
    '<path fill="#be95ff" fill-rule="evenodd" d="M2 6L5 5L10 9L18 2L23 4V20L18 22L10 15L5 19L2 18ZM5 9V15L8 12ZM13 12L18 16V8Z"/>',
  );
  marks.Microsoft = svg(
    ["#ff6034", "#8bc43c", "#39bfff", "#ffbb1e"]
      .map(
        (c, i) =>
          '<rect width="10" height="10" x="' +
          (1 + (i % 2) * 12) +
          '" y="' +
          (1 + Math.floor(i / 2) * 12) +
          '" fill="' +
          c +
          '"/>',
      )
      .join(""),
  );
  marks.Anaconda = svg(
    '<circle cx="12" cy="12" r="9" fill="none" stroke="#65d45d" stroke-width="4" stroke-dasharray="28 1 3 1 2 1 2 1 1 1 1 1 2 1 3 1"/>',
  );
  marks.Postman = svg(
    '<circle cx="12" cy="12" r="12" fill="#ff6c37"/><path fill="white" d="M4 20L12 10L17 7L15 12Z"/><circle cx="17" cy="7" r="3" fill="white"/>',
  );
  marks.Selenium = svg(
    '<rect width="24" height="24" rx="3" fill="#37af42"/><text x="2" y="20" fill="white" font-size="14">Se</text><path stroke="white" fill="none" stroke-width="2" d="M12 5L15 8L21 2"/>',
  );
  marks.pytest = svg(
    '<path fill="#eee" d="M1 4H23V6H1Z"/><path fill="#54cfff" d="M4 8H8V23H4Z"/><path fill="#ffd552" d="M10 8H14V18H10Z"/><path fill="#ff7357" d="M16 8H20V13H16Z"/>',
  );
  // Define the brand colours used by the skill icons.
  const palette = {
    Python: "#3776AB",
    TensorFlow: "#FF6F00",
    CNN: "#0a5cff",
    Flask: "#3BABC3",
    Pandas: "#150458",
    "Jupyter Notebook": "#F37626",
    "VS Code": "#007ACC",
    WordPress: "#21759B",
    XAMPP: "#FB7A24",
    Apache: "#7C297D",
    MySQL: "#4479A1",
    PHP: "#777BB4",
    DFD: "#0a5cff",
    ERD: "#0a5cff",
    Powtoon: "#0a5cff",
    Figma: "#a259ff",
    iOS: "#ffffff",
  };
  Object.assign(marks, {
    TensorFlow:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M1.292 5.856L11.54 0v24l-4.095-2.378V7.603l-6.168 3.564.015-5.31zm21.43 5.311l-.014-5.31L12.46 0v24l4.095-2.378V14.87l3.092 1.788-.018-4.618-3.074-1.756V7.603l6.168 3.564z"/></svg>',
    "Jupyter Notebook":
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.157 22.201A1.784 1.799 0 0 1 5.374 24a1.784 1.799 0 0 1-1.784-1.799 1.784 1.799 0 0 1 1.784-1.799 1.784 1.799 0 0 1 1.783 1.799zM20.582 1.427a1.415 1.427 0 0 1-1.415 1.428 1.415 1.427 0 0 1-1.416-1.428A1.415 1.427 0 0 1 19.167 0a1.415 1.427 0 0 1 1.415 1.427zM4.992 3.336A1.047 1.056 0 0 1 3.946 4.39a1.047 1.056 0 0 1-1.047-1.055A1.047 1.056 0 0 1 3.946 2.28a1.047 1.056 0 0 1 1.046 1.056zm7.336 1.517c3.769 0 7.06 1.38 8.768 3.424a9.363 9.363 0 0 0-3.393-4.547 9.238 9.238 0 0 0-5.377-1.728A9.238 9.238 0 0 0 6.95 3.73a9.363 9.363 0 0 0-3.394 4.547c1.713-2.04 5.004-3.424 8.772-3.424zm.001 13.295c-3.768 0-7.06-1.381-8.768-3.425a9.363 9.363 0 0 0 3.394 4.547A9.238 9.238 0 0 0 12.33 21a9.238 9.238 0 0 0 5.377-1.729 9.363 9.363 0 0 0 3.393-4.547c-1.712 2.044-5.003 3.425-8.772 3.425Z"/></svg>',
    "VS Code":
      '<svg viewBox="0 0 128 128" aria-hidden="true"><path fill-rule="evenodd" d="M90.767 127.126a7.968 7.968 0 0 0 6.35-.244l26.353-12.681a8 8 0 0 0 4.53-7.209V21.009a8 8 0 0 0-4.53-7.21L97.117 1.12a7.97 7.97 0 0 0-9.093 1.548l-50.45 46.026L15.6 32.013a5.328 5.328 0 0 0-6.807.302l-7.048 6.411a5.335 5.335 0 0 0-.006 7.888L20.796 64 1.74 81.387a5.336 5.336 0 0 0 .006 7.887l7.048 6.411a5.327 5.327 0 0 0 6.807.303l21.974-16.68 50.45 46.025a7.96 7.96 0 0 0 2.743 1.793Zm5.252-92.183L57.74 64l38.28 29.058V34.943Z"/></svg>',
    XAMPP:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.792,11.923c0.113,0.043,0.226,0.079,0.334,0.128c0.45,0.203,0.715,0.553,0.748,1.044 c0.041,0.634,0.044,1.271,0.002,1.905c-0.049,0.732-0.725,1.292-1.483,1.271c-0.735-0.021-1.369-0.62-1.397-1.341 c-0.017-0.441-0.003-0.884-0.006-1.326c-0.001-0.239-0.003-0.242-0.245-0.243c-1.363-0.001-2.726,0.008-4.089-0.003 c-0.888-0.007-1.421,0.482-1.471,1.46c-0.019,0.38-0.1,0.727-0.357,1.018c-0.397,0.451-0.898,0.601-1.472,0.466 c-0.554-0.131-0.867-0.522-1.035-1.048c-0.117-0.367-0.056-0.737,0.012-1.094c0.341-1.797,1.366-3.006,3.125-3.555 c0.357-0.112,0.731-0.166,1.105-0.166c0.94,0.001,1.881,0.001,2.821-0.001c0.128,0,0.257-0.012,0.385-0.021 c0.702-0.051,1.166-0.511,1.22-1.352c0.004-0.064,0-0.129,0.001-0.193c0.011-0.788,0.605-1.396,1.393-1.425 c0.787-0.029,1.438,0.527,1.493,1.318c0.076,1.083-0.265,2.046-0.913,2.907C16.903,11.751,16.819,11.816,16.792,11.923z M8.249,10.436c-0.258-0.008-0.571,0.018-0.882-0.035c-0.536-0.09-0.876-0.39-1.02-0.916C6.19,8.912,6.25,8.388,6.698,7.96 C7.154,7.526,7.694,7.4,8.285,7.645c0.52,0.216,0.859,0.731,0.89,1.293C9.2,9.382,9.178,9.828,9.182,10.272 c0.001,0.116-0.043,0.167-0.161,0.165C8.781,10.434,8.542,10.436,8.249,10.436z M21.682,0H2.318C1.102,0,0.116,0.986,0.116,2.202 v19.317c0,1.37,1.111,2.481,2.481,2.481h18.807c1.37,0,2.481-1.111,2.481-2.481V2.202C23.884,0.986,22.898,0,21.682,0z M20.125,12.473c0.519,0.804,0.733,1.69,0.677,2.657c-0.108,1.886-1.413,3.474-3.25,3.916c-2.585,0.623-4.566-0.923-5.233-2.794 c-0.109-0.304-0.16-0.622-0.224-0.985c-0.068,0.414-0.115,0.789-0.264,1.134c-0.697,1.617-1.884,2.603-3.665,2.799 c-2.104,0.232-4.048-1.067-4.632-3.084c-0.25-0.863-0.175-1.747-0.068-2.625c0.08-0.653,0.321-1.268,0.632-1.848 c0.057-0.106,0.057-0.184-0.01-0.285c-0.561-0.845-0.779-1.777-0.7-2.784C3.43,8.035,3.56,7.52,3.805,7.038 C4.52,5.626,6.09,4.427,8.193,4.626c1.849,0.175,3.562,1.77,3.83,3.564c0.013,0.09,0.039,0.178,0.068,0.311 c0.044-0.241,0.076-0.439,0.118-0.636c0.344-1.63,1.94-3.335,4.201-3.357c2.292-0.021,3.99,1.776,4.31,3.446 c0.17,0.888,0.089,1.776-0.103,2.663c-0.112,0.517-0.31,1.008-0.524,1.492C20.034,12.245,20.043,12.345,20.125,12.473z"/></svg>',
  });
  marks.NumPy = svg(
    '<path fill="#4dabcf" d="M1 6L12 1L23 6L12 11Z M1 8L11 13V24L1 18Z"/><path fill="#4d77cf" d="M13 13L23 8V18L13 24Z"/><path stroke="#080c2e" d="M6 3L18 9M18 3L6 9M6 10V21M0 12L11 18"/>',
  );
  // Draw Adobe icons using the product initials and brand colours.
  const adobeIcon = (letters, bg, fg) => svg(
    `<rect width="24" height="24" rx="5" fill="${bg}"/><text x="12" y="16.7" text-anchor="middle" font-family="Arial,sans-serif" font-weight="bold" font-size="13" fill="${fg}">${letters}</text>`
  );
  Object.assign(marks, {
    Illustrator: adobeIcon("Ai","#330000","#ff9a00"),
    Photoshop: adobeIcon("Ps","#001e36","#31a8ff"),
    "Premiere Pro": adobeIcon("Pr","#00005b","#9999ff"),
    "After Effects": adobeIcon("Ae","#00005b","#9999ff"),
    Excel: svg('<rect x="7" y="1" width="16" height="22" rx="2" fill="#185c37"/><path fill="#33c481" d="M7 2h15v10H7z"/><path fill="#21a366" d="M15 2h7v15h-7z"/><rect y="5" width="14" height="14" rx="2" fill="#107c41"/><path stroke="white" stroke-width="2" d="m4 8 6 8m0-8-6 8"/>'),
    "Google Sheets": svg('<path fill="#0f9d58" d="M3 1h12l6 6v16H3z"/><path fill="#87ceac" d="M15 1v6h6z"/><path fill="none" stroke="white" stroke-width="1.3" d="M7 10h10v9H7zM12 10v9M7 13h10M7 16h10"/>'),
    Canva: svg('<defs><linearGradient id="xp-canva" x2="1" y2="1"><stop stop-color="#00ded4"/><stop offset="1" stop-color="#8734ff"/></linearGradient></defs><circle cx="12" cy="12" r="12" fill="url(#xp-canva)"/><path fill="none" stroke="white" stroke-width="1.8" stroke-linecap="round" d="M15 10C20 1 9 4 7 13S14 20 17 15"/>'),
    Apache: svg('<path fill="#ed693b" d="M4 23Q11 5 20 1Q17 1 13 4L12 8 11 6Q8 10 7 15L6 14Z"/><path fill="#d42e57" d="M6 20Q12 7 20 1L18 8 15 10 17 10 14 15 10 16 12 17Z"/><path fill="#ac65cc" d="M3 24 7 16 12 11 5 24Z"/>')
  });
  // Add icons to the tools listed under each internship.
  document.querySelectorAll(".xp .tools > span").forEach(addMark);
  const panel = get("#skp");
  // Match each skill label to its icon.
  function addMark(li) {
      const name = li.textContent,
        key = marks[name] ? name : name.split(" ")[0],
        badge = make("span", "tech-mark");
      badge.setAttribute("aria-hidden", "true");
      badge.innerHTML =
        marks[key] ||
        stroke(
          key.startsWith("REST")
            ? "M8 6L2 12L8 18M16 6L22 12L16 18M14 3L10 21"
            : "M4 12L10 18L21 6",
        );
      if (key === "GitHub") badge.classList.add("outline-mark");
      if (palette[name]) badge.style.setProperty("--brand", palette[name]);
      li.prepend(badge);
  }
  // Refresh the icons when the selected skill category changes.
  function decorate() {
    panel.querySelectorAll("li").forEach(addMark);
  }
  new MutationObserver(decorate).observe(panel, { childList: true });
  decorate();
  // Collect the certificates and prepare the horizontal gallery.
  const strip = get(".certs"),
    hint = strip.previousElementSibling,
    controls = make("div", "cert-controls");
  hint.textContent =
    "Swipe or use the arrows. Select a certificate to enlarge it.";
  // Give the first credential its own featured area.
  const professional = make("div", "featured-credential");
  hint.before(
    make("h4", "cert-category", "Professional Certificate"),
    professional,
    make("h4", "cert-category", "Individual Courses"),
  );
  hint.after(controls);
  const data = [...strip.children].map((card) => ({
    name: card.querySelector("b").textContent,
    date: card.querySelector(".dt").textContent,
    src: card.querySelector("img").src,
    brand: card.querySelector(".ico").cloneNode(true),
  }));
  // Create the enlarged certificate viewer and navigation buttons.
  const viewer = make("dialog", "cert-view");
  viewer.setAttribute("aria-label", "Certificate viewer");
  viewer.innerHTML =
    '<div><button aria-label="Previous certificate">←</button><span aria-live="polite"></span><button aria-label="Next certificate">→</button><button aria-label="Close certificate">×</button></div><img alt="">';
  document.body.append(viewer);
  let selected = 0;
  const [back, next, close] = viewer.querySelectorAll("button");
  // Show the selected certificate in the viewer.
  function display(i) {
    selected = (i + data.length) % data.length;
    const item = data[selected],
      img = viewer.querySelector("img");
    img.src = item.src;
    img.alt = item.name;
    viewer.querySelector("span").textContent =
      selected + 1 + " / " + data.length + " · " + item.name;
  }
  back.onclick = () => display(selected - 1);
  next.onclick = () => display(selected + 1);
  close.onclick = () => viewer.close();
  viewer.onkeydown = (e) => {
    if (e.key === "ArrowRight") next.click();
    if (e.key === "ArrowLeft") back.click();
  };
  strip.replaceChildren();
  // Convert certificate entries into clickable preview cards.
  const allCards = data.map((item, i) => {
    const card = make("button", "cert-tile"),
      pic = make("img", "cert-thumb"),
      line = make("span", "cert-line");
    pic.src = item.src;
    pic.alt = "";
    line.append(item.brand, make("small", "", item.date));
    card.append(pic, line, make("strong", "", item.name));
    card.onclick = () => {
      display(i);
      viewer.showModal();
    };
    if (i === 0) {
      const copy = make("span", "award-copy");
      copy.append(
        line,
        card.lastElementChild,
        make("span", "view-award", "View certificate ↗"),
      );
      card.append(copy);
      professional.append(card);
    } else strip.append(card);
    return card;
  });
  // Add controls for moving through the remaining certificates.
  const cards = allCards.slice(1);
  const prev = make("button", "", "←"),
    forward = make("button", "", "→"),
    count = make("span", "");
  prev.setAttribute("aria-label", "Scroll certificates left");
  forward.setAttribute("aria-label", "Scroll certificates right");
  controls.append(prev, count, forward);
  function go(dir) {
    strip.scrollBy({ left: dir * (cards[1].offsetLeft - cards[0].offsetLeft) });
  }
  prev.onclick = () => go(-1);
  forward.onclick = () => go(1);
  // Update the counter and disable arrows at the ends of the gallery.
  function refresh() {
    const left = strip.scrollLeft,
      max = strip.scrollWidth - strip.clientWidth;
    controls.hidden = max <= 2;
    prev.disabled = left < 2;
    forward.disabled = left >= max - 2;
    const bounds = strip.getBoundingClientRect();
    const visible = cards
      .map((c, i) => {
        const r = c.getBoundingClientRect();
        return r.left >= bounds.left - 2 && r.right <= bounds.right + 2
          ? i + 1
          : 0;
      })
      .filter(Boolean);
    count.textContent = visible.length
      ? (visible.length > 1 ? visible[0] + "–" + visible.at(-1) : visible[0]) +
        " / " +
        cards.length
      : cards.length + " certificates";
  }
  strip.onscroll = refresh;
  addEventListener("resize", refresh);
  refresh();
  // Move keyboard focus between cards with the arrow keys.
  strip.onkeydown = (e) => {
    if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
      e.preventDefault();
      cards[
        cards.indexOf(e.target) + (e.key === "ArrowLeft" ? -1 : 1)
      ]?.focus();
    }
  };
  // Reveal sections as they enter the screen unless reduced motion is enabled.
  if (
    "IntersectionObserver" in window &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    const observer = new IntersectionObserver((list) =>
      list.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("intro-rise");
          observer.unobserve(e.target);
        }
      }),
    );
    document
      .querySelectorAll("#m-about .sh,.milestone,.certs,.sk,.langs,.soft")
      .forEach((n) => observer.observe(n));
  }
})();
