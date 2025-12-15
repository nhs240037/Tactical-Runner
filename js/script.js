setInterval(() => {
  hue = hue > 359 ? 0 : hue + 1;
}, 400)
let themeMode = "light";
let lightness = 0.7;
function SetColorScheme(scheme) {
  let res;
  if (scheme == "light" || scheme == "dark") {
    res = scheme;
  } else {
    res = (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) ? "dark" : "light";
  }
  if (res == "dark") {
    lightness = 0.3;
    themeMode = "dark";
  } else {
    lightness = 0.7;
    themeMode = "light";
  }
}
SetColorScheme();

window.addEventListener("resize", () => {
  SetColorScheme();
  editorInput.setOption("theme", "base16-" + themeMode + " tactical");
  editorOutput.setOption("theme", "base16-" + themeMode + " tactical");

});
document.querySelector("#input").addEventListener("input", () => {
  let val = document.querySelector("#input").value;
  let out = document.querySelector("#output");
  let outputval;
  try {
    outputval = eval(val)
    out.style.color = "black";
    out.style.fontStyle = "normal";
  } catch (e) {
    outputval = e;
    out.style.color = "red";
    out.style.fontStyle = "italic";
  };
  out.value = outputval;
});
let editorInput = CodeMirror(document.querySelector("#input"), {
  lineNumbers: true,
  theme: "base16-" + themeMode + " tactical",
  mode: "javascript",
  tabSize: 2,
  inputStyle: "textarea",
  autocorrect: true,
  cursorBlinkRate: 0,
  //   value: `// Demo code (the actual new parser character stream implementation)

  // function StringStream(string) {
  //   this.pos = 0;
  //   this.string = string;
  // }

  // StringStream.prototype = {
  //   done: function() {return this.pos >= this.string.length;},
  //   peek: function() {return this.string.charAt(this.pos);},
  //   next: function() {
  //     if (this.pos < this.string.length)
  //       return this.string.charAt(this.pos++);
  //   },
  //   eat: function(match) {
  //     var ch = this.string.charAt(this.pos);
  //     if (typeof match == "string") var ok = ch == match;
  //     else var ok = ch && match.test ? match.test(ch) : match(ch);
  //     if (ok) {this.pos++; return ch;}
  //   },
  //   eatWhile: function(match) {
  //     var start = this.pos;
  //     while (this.eat(match));
  //     if (this.pos > start) return this.string.slice(start, this.pos);
  //   },
  //   backUp: function(n) {this.pos -= n;},
  //   column: function() {return this.pos;},
  //   eatSpace: function() {
  //     var start = this.pos;
  //     while (/\s/.test(this.string.charAt(this.pos))) this.pos++;
  //     return this.pos - start;
  //   },
  //   match: function(pattern, consume, caseInsensitive) {
  //     if (typeof pattern == "string") {
  //       function cased(str) {return caseInsensitive ? str.toLowerCase() : str;}
  //       if (cased(this.string).indexOf(cased(pattern), this.pos) == this.pos) {
  //         if (consume !== false) this.pos += str.length;
  //         return true;
  //       }
  //     }
  //     else {
  //       var match = this.string.slice(this.pos).match(pattern);
  //       if (match && consume !== false) this.pos += match[0].length;
  //       return match;
  //     }
  //   }
  // };`
});
let editorOutput = CodeMirror(document.querySelector("#output"), {
  lineNumbers: false,
  theme: "base16-" + themeMode + " tactical",
  readOnly: "nocursor",
  mode: "none",
  inputStyle: "contenteditable"
});
editorInput.on("change", (cm, change) => {
  if (change?.origin !== "setValue") {
    let val = cm.getValue();
    let out = editorOutput;
    let outputval;
    if (val.includes("while(")) {
      val = val.replaceAll("//while(", "while(");
      val = val.replaceAll("while(", "//while(");
      cm.setValue(val);
    }

    try {
      outputval = eval(val)
      // out.style.color = "black";
      // out.style.fontStyle = "normal";
    } catch (e) {
      outputval = e;
      // out.style.color = "red";
      // out.style.fontStyle = "italic";
    };
    console.log(change);
    out.setValue(String(outputval));
  }
});