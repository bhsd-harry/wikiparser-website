import {node, reDoS, extend, getOxlintConfig} from '@bhsd/code-standard';

const config = getOxlintConfig(extend(
	...node,
	...reDoS,
));

export default config;
