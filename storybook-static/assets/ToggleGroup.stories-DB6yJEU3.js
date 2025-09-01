import{j as e}from"./jsx-runtime-Yb_4y5hn.js";import{r as J,R as i}from"./index-BwDkhjyp.js";import{P as T,a as K,c as Q}from"./index-BaneOEgM.js";import{c as S,I as X,R as Z}from"./index-Br30JI4Q.js";import{u as I}from"./index-BbxweRcM.js";import{u as ee}from"./index-Dals2Yvo.js";import{c as te}from"./index-CbrxPx-V.js";import{c as w}from"./index-D-KgF5mV.js";import{c as v}from"./createReactComponent-CkLqyp8j.js";import"./_commonjsHelpers-BosuxZz1.js";import"./index-aS4jWOJ1.js";import"./index-BC3FPLoP.js";import"./index-CUpzF0nK.js";import"./index-DqKkHM4u.js";/**
 * @license @tabler/icons-react v3.34.1 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */const oe=[["path",{d:"M4 10a2 2 0 1 0 4 0a2 2 0 0 0 -4 0",key:"svg-0"}],["path",{d:"M6 4v4",key:"svg-1"}],["path",{d:"M6 12v8",key:"svg-2"}],["path",{d:"M10 16a2 2 0 1 0 4 0a2 2 0 0 0 -4 0",key:"svg-3"}],["path",{d:"M12 4v10",key:"svg-4"}],["path",{d:"M12 18v2",key:"svg-5"}],["path",{d:"M16 7a2 2 0 1 0 4 0a2 2 0 0 0 -4 0",key:"svg-6"}],["path",{d:"M18 4v1",key:"svg-7"}],["path",{d:"M18 9v11",key:"svg-8"}]],ae=v("outline","adjustments","Adjustments",oe);/**
 * @license @tabler/icons-react v3.34.1 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */const re=[["path",{d:"M4 6l16 0",key:"svg-0"}],["path",{d:"M8 12l8 0",key:"svg-1"}],["path",{d:"M6 18l12 0",key:"svg-2"}]],ne=v("outline","align-center","AlignCenter",re);/**
 * @license @tabler/icons-react v3.34.1 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */const se=[["path",{d:"M4 6l16 0",key:"svg-0"}],["path",{d:"M4 12l10 0",key:"svg-1"}],["path",{d:"M4 18l14 0",key:"svg-2"}]],le=v("outline","align-left","AlignLeft",se);/**
 * @license @tabler/icons-react v3.34.1 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */const de=[["path",{d:"M4 6l16 0",key:"svg-0"}],["path",{d:"M10 12l10 0",key:"svg-1"}],["path",{d:"M6 18l14 0",key:"svg-2"}]],ie=v("outline","align-right","AlignRight",de);/**
 * @license @tabler/icons-react v3.34.1 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */const ue=[["path",{d:"M4 7a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12z",key:"svg-0"}],["path",{d:"M16 3v4",key:"svg-1"}],["path",{d:"M8 3v4",key:"svg-2"}],["path",{d:"M4 11h16",key:"svg-3"}],["path",{d:"M11 15h1",key:"svg-4"}],["path",{d:"M12 15v3",key:"svg-5"}]],ge=v("outline","calendar","Calendar",ue);/**
 * @license @tabler/icons-react v3.34.1 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */const ce=[["path",{d:"M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4",key:"svg-0"}],["path",{d:"M13.5 6.5l4 4",key:"svg-1"}]],pe=v("outline","pencil","Pencil",ce);var E="Toggle",D=J.forwardRef((t,o)=>{const{pressed:r,defaultPressed:a,onPressedChange:n,...d}=t,[s,l]=I({prop:r,onChange:n,defaultProp:a??!1,caller:E});return e.jsx(T.button,{type:"button","aria-pressed":s,"data-state":s?"on":"off","data-disabled":t.disabled?"":void 0,...d,ref:o,onClick:K(t.onClick,()=>{t.disabled||l(!s)})})});D.displayName=E;var g="ToggleGroup",[B,Ne]=Q(g,[S]),$=S(),j=i.forwardRef((t,o)=>{const{type:r,...a}=t;if(r==="single"){const n=a;return e.jsx(me,{...n,ref:o})}if(r==="multiple"){const n=a;return e.jsx(ve,{...n,ref:o})}throw new Error(`Missing prop \`type\` expected on \`${g}\``)});j.displayName=g;var[L,F]=B(g),me=i.forwardRef((t,o)=>{const{value:r,defaultValue:a,onValueChange:n=()=>{},...d}=t,[s,l]=I({prop:r,defaultProp:a??"",onChange:n,caller:g});return e.jsx(L,{scope:t.__scopeToggleGroup,type:"single",value:i.useMemo(()=>s?[s]:[],[s]),onItemActivate:l,onItemDeactivate:i.useCallback(()=>l(""),[l]),children:e.jsx(W,{...d,ref:o})})}),ve=i.forwardRef((t,o)=>{const{value:r,defaultValue:a,onValueChange:n=()=>{},...d}=t,[s,l]=I({prop:r,defaultProp:a??[],onChange:n,caller:g}),c=i.useCallback(p=>l((m=[])=>[...m,p]),[l]),G=i.useCallback(p=>l((m=[])=>m.filter(q=>q!==p)),[l]);return e.jsx(L,{scope:t.__scopeToggleGroup,type:"multiple",value:s,onItemActivate:c,onItemDeactivate:G,children:e.jsx(W,{...d,ref:o})})});j.displayName=g;var[he,fe]=B(g),W=i.forwardRef((t,o)=>{const{__scopeToggleGroup:r,disabled:a=!1,rovingFocus:n=!0,orientation:d,dir:s,loop:l=!0,...c}=t,G=$(r),p=ee(s),m={role:"group",dir:p,...c};return e.jsx(he,{scope:r,rovingFocus:n,disabled:a,children:n?e.jsx(Z,{asChild:!0,...G,orientation:d,dir:p,loop:l,children:e.jsx(T.div,{...m,ref:o})}):e.jsx(T.div,{...m,ref:o})})}),b="ToggleGroupItem",O=i.forwardRef((t,o)=>{const r=F(b,t.__scopeToggleGroup),a=fe(b,t.__scopeToggleGroup),n=$(t.__scopeToggleGroup),d=r.value.includes(t.value),s=a.disabled||t.disabled,l={...t,pressed:d,disabled:s},c=i.useRef(null);return a.rovingFocus?e.jsx(X,{asChild:!0,...n,focusable:!s,active:d,ref:c,children:e.jsx(k,{...l,ref:o})}):e.jsx(k,{...l,ref:o})});O.displayName=b;var k=i.forwardRef((t,o)=>{const{__scopeToggleGroup:r,value:a,...n}=t,d=F(b,r),s={role:"radio","aria-checked":t.pressed,"aria-pressed":void 0},l=d.type==="single"?s:void 0;return e.jsx(D,{...l,...n,ref:o,onPressedChange:c=>{c?d.onItemActivate(a):d.onItemDeactivate(a)}})}),Y=j,H=O;const U=i.createContext({variant:"secondary",shape:"default"}),ye=te("inline-flex items-center justify-center whitespace-nowrap font-bold font-sans transition-colors focus:outline-none focus:z-10 disabled:opacity-50 disabled:cursor-not-allowed [&:not(:first-child)]:-ml-px",{variants:{variant:{primary:"bg-Button-bg-button-primary-default text-Text-text-on-dark hover:bg-Button-bg-button-primary-hover focus-visible:ring-Shadow-shadow-primary-focused",secondary:"bg-Button-bg-button-secondary-default text-Text-text-on-light border border-Stroke-stroke-btn-secondary data-[state=on]:bg-Button-bg-button-primary-default data-[state=on]:text-Text-text-on-dark hover:bg-Button-bg-button-secondary-hover data-[state=on]:border-transparent","secondary-brand":"bg-Button-bg-button-secondary-brand-default text-Text-text-main border border-Stroke-stroke-btn-brand data-[state=on]:bg-Button-bg-button-primary-default data-[state=on]:text-Text-text-on-dark hover:bg-Button-bg-button-secondary-brand-hover data-[state=on]:border-transparent"},shape:{default:"first:rounded-l-md last:rounded-r-md",rounded:"first:rounded-l-full last:rounded-r-full"},size:{sm:"h-8 px-3 text-sm",md:"h-10 px-4 text-base",lg:"h-12 px-5 text-base"}},defaultVariants:{variant:"secondary",shape:"default",size:"md"}}),h=i.forwardRef(({className:t,variant:o,shape:r,size:a,children:n,...d},s)=>e.jsx(Y,{ref:s,className:w("inline-flex",t),...d,children:e.jsx(U.Provider,{value:{variant:o,shape:r},children:n})}));h.displayName=Y.displayName;const u=i.forwardRef(({className:t,...o},r)=>{const a=i.useContext(U);return e.jsx(H,{ref:r,className:w(ye({variant:a.variant,shape:a.shape}),t),...o})});u.displayName=H.displayName;h.__docgenInfo={description:"",methods:[]};u.__docgenInfo={description:"",methods:[]};const ze={title:"Components/ToggleGroup",component:h,tags:["autodocs"],argTypes:{type:{control:"radio",options:["single","multiple"],defaultValue:"single"},variant:{control:"select",options:["secondary","secondary-brand","primary"],defaultValue:"secondary"},shape:{control:"radio",options:["default","rounded"],defaultValue:"default"},size:{control:"select",options:["sm","md","lg"],defaultValue:"md"}}},f={name:"Default Toggle Group",args:{type:"single",variant:"secondary",shape:"default",defaultValue:"center"},render:t=>e.jsxs(h,{...t,children:[e.jsx(u,{value:"left","aria-label":"Align left",children:e.jsx(le,{size:16})}),e.jsx(u,{value:"center","aria-label":"Align center",children:e.jsx(ne,{size:16})}),e.jsx(u,{value:"right","aria-label":"Align right",children:e.jsx(ie,{size:16})})]})},y={name:"Rounded (Pill) Shape",args:{type:"single",variant:"secondary-brand",shape:"rounded",defaultValue:"edit"},render:t=>e.jsxs(h,{...t,children:[e.jsx(u,{value:"edit","aria-label":"Edit",children:e.jsx(pe,{size:16})}),e.jsx(u,{value:"adjust","aria-label":"Adjust",children:e.jsx(ae,{size:16})}),e.jsx(u,{value:"calendar","aria-label":"Calendar",children:e.jsx(ge,{size:16})})]})},x={name:"With Text Labels",args:{type:"single",variant:"secondary",shape:"default",defaultValue:"months"},render:t=>e.jsxs(h,{...t,children:[e.jsx(u,{value:"days",children:"Days"}),e.jsx(u,{value:"months",children:"Months"}),e.jsx(u,{value:"years",children:"Years"})]})};var M,C,_;f.parameters={...f.parameters,docs:{...(M=f.parameters)==null?void 0:M.docs,source:{originalSource:`{
  name: 'Default Toggle Group',
  args: {
    type: 'single',
    variant: 'secondary',
    shape: 'default',
    defaultValue: 'center' // Radix uses defaultValue for uncontrolled components
  },
  render: args => <ToggleGroup {...args}>\r
            <ToggleGroupItem value="left" aria-label="Align left">\r
                <IconAlignLeft size={16} />\r
            </ToggleGroupItem>\r
            <ToggleGroupItem value="center" aria-label="Align center">\r
                <IconAlignCenter size={16} />\r
            </ToggleGroupItem>\r
            <ToggleGroupItem value="right" aria-label="Align right">\r
                <IconAlignRight size={16} />\r
            </ToggleGroupItem>\r
        </ToggleGroup>
}`,...(_=(C=f.parameters)==null?void 0:C.docs)==null?void 0:_.source}}};var P,A,R;y.parameters={...y.parameters,docs:{...(P=y.parameters)==null?void 0:P.docs,source:{originalSource:`{
  name: 'Rounded (Pill) Shape',
  args: {
    type: 'single',
    variant: 'secondary-brand',
    shape: 'rounded',
    defaultValue: 'edit'
  },
  render: args => <ToggleGroup {...args}>\r
            <ToggleGroupItem value="edit" aria-label="Edit">\r
                <IconPencil size={16} />\r
            </ToggleGroupItem>\r
            <ToggleGroupItem value="adjust" aria-label="Adjust">\r
                <IconAdjustments size={16} />\r
            </ToggleGroupItem>\r
            <ToggleGroupItem value="calendar" aria-label="Calendar">\r
                <IconCalendar size={16} />\r
            </ToggleGroupItem>\r
        </ToggleGroup>
}`,...(R=(A=y.parameters)==null?void 0:A.docs)==null?void 0:R.source}}};var V,N,z;x.parameters={...x.parameters,docs:{...(V=x.parameters)==null?void 0:V.docs,source:{originalSource:`{
  name: 'With Text Labels',
  args: {
    type: 'single',
    variant: 'secondary',
    shape: 'default',
    defaultValue: 'months'
  },
  render: args => <ToggleGroup {...args}>\r
            <ToggleGroupItem value="days">Days</ToggleGroupItem>\r
            <ToggleGroupItem value="months">Months</ToggleGroupItem>\r
            <ToggleGroupItem value="years">Years</ToggleGroupItem>\r
        </ToggleGroup>
}`,...(z=(N=x.parameters)==null?void 0:N.docs)==null?void 0:z.source}}};const Se=["Default","RoundedPill","WithLabels"];export{f as Default,y as RoundedPill,x as WithLabels,Se as __namedExportsOrder,ze as default};
