import{j as e}from"./jsx-runtime-Yb_4y5hn.js";import{R as C}from"./index-BwDkhjyp.js";import{c as M}from"./index-CbrxPx-V.js";import{c as a}from"./index-D-KgF5mV.js";import{c as l}from"./createReactComponent-CkLqyp8j.js";import"./_commonjsHelpers-BosuxZz1.js";/**
 * @license @tabler/icons-react v3.34.1 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */const W=[["path",{d:"M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0",key:"svg-0"}],["path",{d:"M12 8v4",key:"svg-1"}],["path",{d:"M12 16h.01",key:"svg-2"}]],_=l("outline","alert-circle","AlertCircle",W);/**
 * @license @tabler/icons-react v3.34.1 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */const q=[["path",{d:"M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0",key:"svg-0"}],["path",{d:"M9 12l2 2l4 -4",key:"svg-1"}]],R=l("outline","circle-check","CircleCheck",q);/**
 * @license @tabler/icons-react v3.34.1 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */const E=[["path",{d:"M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0",key:"svg-0"}],["path",{d:"M12 9v4",key:"svg-1"}],["path",{d:"M12 16v.01",key:"svg-2"}]],z=l("outline","exclamation-circle","ExclamationCircle",E);/**
 * @license @tabler/icons-react v3.34.1 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */const L=[["path",{d:"M3 7a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-10z",key:"svg-0"}],["path",{d:"M3 7l9 6l9 -6",key:"svg-1"}]],V=l("outline","mail","Mail",L),$=M("flex w-full rounded-md border shadow-sm transition-colors",{variants:{variant:{default:"bg-Input-bg-input-default border-Stroke-stroke-input-default focus-within:border-Stroke-stroke-input-focused focus-within:ring-2 focus-within:ring-Shadow-shadow-primary-focused",destructive:"bg-Input-bg-input-default border-Stroke-stroke-input-error focus-within:border-Stroke-stroke-input-error focus-within:ring-2 focus-within:ring-Shadow-shadow-error-focused",success:"bg-Input-bg-input-default border-Succes-green-100 focus-within:border-Succes-green-100 focus-within:ring-2 focus-within:ring-Shadow-shadow-success-focused",warning:"bg-Input-bg-input-default border-Warning-orange-100 focus-within:border-Warning-orange-100 focus-within:ring-2 focus-within:ring-Shadow-shadow-warning-focused"},disabled:{true:"bg-Input-bg-input-disabled border-Stroke-stroke-input-disabled cursor-not-allowed"}},defaultVariants:{variant:"default"}}),r=C.forwardRef(({as:t="input",className:c,variant:n,inputSize:u="md",disabled:s,label:p,helperText:m,leadingIcon:g,trailingIcon:f,isWireframe:T,...h},N)=>{const S=t,d=()=>{switch(n){case"destructive":return"text-Text-text-error";case"success":return"text-Text-text-success";case"warning":return"text-Text-text-warning";default:return"text-Text-text-secondary-dark"}},x={sm:"h-8 text-sm",md:"h-10 text-base",lg:"h-12 text-base"};if(T){const j=t==="textarea"?"h-24":x[u];return e.jsxs("div",{className:"w-full animate-pulse",children:[e.jsx("div",{className:"h-4 w-1/4 bg-Neutral-grey-200 rounded-sm mb-1"}),e.jsx("div",{className:a("flex items-center p-2 w-full rounded-md bg-Input-bg-input-default border border-Stroke-stroke-input-default",j),children:e.jsx("div",{className:"w-full h-full bg-Neutral-grey-200 rounded-sm"})}),e.jsx("div",{className:"h-3 w-1/2 bg-Neutral-grey-200 rounded-sm mt-1"})]})}return e.jsxs("div",{className:a("w-full",s&&"opacity-50"),children:[p&&e.jsx("label",{htmlFor:h.id,className:a("block text-sm font-bold font-heading mb-1",s?"text-Text-text-disabled-dark":d()),children:p}),e.jsxs("div",{className:a($({variant:n,disabled:s}),t==="input"&&x[u],"items-center"),children:[g&&t==="input"&&e.jsx(g,{className:"h-5 w-5 ml-3 text-Text-text-secondary-dark flex-shrink-0"}),e.jsx(S,{ref:N,disabled:s,className:a("flex-grow h-full bg-transparent px-3 py-2 text-sm placeholder:text-neutral-400 focus:outline-none disabled:cursor-not-allowed","text-Text-text-on-light",t==="textarea"&&"min-h-[80px]",c),...h}),f&&t==="input"&&e.jsx(f,{className:a("h-5 w-5 mr-3 flex-shrink-0",d())})]}),m&&e.jsx("p",{className:a("mt-1 text-xs font-sans",s?"text-Text-text-disabled-dark":d()),children:m})]})});r.displayName="Input";r.__docgenInfo={description:"",methods:[],displayName:"Input",props:{as:{required:!1,tsType:{name:"union",raw:"'input' | 'textarea'",elements:[{name:"literal",value:"'input'"},{name:"literal",value:"'textarea'"}]},description:"",defaultValue:{value:"'input'",computed:!1}},label:{required:!1,tsType:{name:"string"},description:""},helperText:{required:!1,tsType:{name:"string"},description:""},inputSize:{required:!1,tsType:{name:"union",raw:"'sm' | 'md' | 'lg'",elements:[{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"}]},description:"",defaultValue:{value:"'md'",computed:!1}},leadingIcon:{required:!1,tsType:{name:"ReactElementType",raw:"React.ElementType"},description:""},trailingIcon:{required:!1,tsType:{name:"ReactElementType",raw:"React.ElementType"},description:""},isWireframe:{required:!1,tsType:{name:"boolean"},description:""}}};const H={title:"Components/Input",component:r,tags:["autodocs"],argTypes:{as:{control:{type:"radio"},options:["input","textarea"]},variant:{control:{type:"radio"},options:["default","destructive","success","warning"]},inputSize:{control:{type:"select"},options:["sm","md","lg"],if:{arg:"as",eq:"input"}},label:{control:"text"},helperText:{control:"text"},disabled:{control:"boolean"},isWireframe:{control:"boolean"},showLeadingIcon:{control:"boolean",name:"Show Leading Icon",if:{arg:"as",eq:"input"}},showTrailingIcon:{control:"boolean",name:"Show Trailing Icon",if:{arg:"as",eq:"input"}},leadingIcon:{control:{type:null}},trailingIcon:{control:{type:null}}}},A=t=>{switch(t){case"destructive":return _;case"success":return R;case"warning":return z;default:return}},o={args:{as:"input",variant:"default",inputSize:"md",label:"Contact",placeholder:"you@example.com",helperText:"We'll never share your email.",disabled:!1,isWireframe:!1,showLeadingIcon:!0,showTrailingIcon:!0},render:({showLeadingIcon:t,showTrailingIcon:c,...n})=>e.jsx(r,{...n,leadingIcon:n.as==="input"&&t?V:void 0,trailingIcon:n.as==="input"&&c?A(n.variant):void 0,rows:n.as==="textarea"?5:void 0})},i={args:{isWireframe:!0},render:t=>e.jsxs("div",{className:"space-y-8",children:[e.jsx(r,{...t,as:"input"}),e.jsx(r,{...t,as:"textarea"})]})};var w,v,b;o.parameters={...o.parameters,docs:{...(w=o.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    as: 'input',
    variant: 'default',
    inputSize: 'md',
    label: 'Contact',
    placeholder: 'you@example.com',
    helperText: "We'll never share your email.",
    disabled: false,
    isWireframe: false,
    showLeadingIcon: true,
    showTrailingIcon: true
  },
  render: ({
    showLeadingIcon,
    showTrailingIcon,
    ...args
  }) => {
    return <Input {...args} leadingIcon={args.as === 'input' && showLeadingIcon ? IconMail : undefined} trailingIcon={args.as === 'input' && showTrailingIcon ? getTrailingIcon(args.variant) : undefined} rows={args.as === 'textarea' ? 5 : undefined} />;
  }
}`,...(b=(v=o.parameters)==null?void 0:v.docs)==null?void 0:b.source}}};var y,I,k;i.parameters={...i.parameters,docs:{...(y=i.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: {
    isWireframe: true
  },
  render: args => <div className="space-y-8">\r
            <Input {...args} as="input" />\r
            <Input {...args} as="textarea" />\r
        </div>
}`,...(k=(I=i.parameters)==null?void 0:I.docs)==null?void 0:k.source}}};const J=["Playground","Wireframe"];export{o as Playground,i as Wireframe,J as __namedExportsOrder,H as default};
