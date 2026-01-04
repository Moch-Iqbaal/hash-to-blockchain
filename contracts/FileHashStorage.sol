//SPDX-License-Identifier: MIT

pragma solidity ^0.8.0;

contract FileHashStorage{ 
    string[] public hashes;

    function storeHash(string memory _hash) public { 
        hashes.push(_hash);
    }

    function getHash(uint index) public view returns(string memory) {
        return hashes[index];
    }
}
